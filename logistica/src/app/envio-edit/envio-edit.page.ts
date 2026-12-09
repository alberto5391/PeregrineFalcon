import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import axios from 'axios';
import { environment } from '../../environments/environment';
import { ESTADOS_ENVIO } from '../services/estados-envio';

@Component({
  selector: 'app-envio-edit',
  templateUrl: './envio-edit.page.html',
  styleUrls: ['./envio-edit.page.scss'],
  standalone: false
})
export class EnvioEditPage implements OnInit {
  id: string | null = null;
  estados = ESTADOS_ENVIO;
  envio: any = {
    estado_actual: '',
    costoenvio: null
  };

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.cargarEnvio(this.id);
    }
  }

  // Carga los datos actuales antes de editar
  async cargarEnvio(id: string) {
    try {
      const response = await axios.get(`${environment.apiUrl}/items/envios/${id}`);
      this.envio = response.data.data;
    } catch (error) {
      console.error('Error al cargar el envío:', error);
    }
  }

  // Ejecuta el método PATCH para actualizar
  async actualizarEnvio() {
    try {
      // Solo enviamos los campos que queremos actualizar
      const datosAActualizar = {
        estado_actual: this.envio.estado_actual,
        costoenvio: this.envio.costoenvio
      };
      
      const response = await axios.patch(`${environment.apiUrl}/items/envios/${this.id}`, datosAActualizar);
      console.log('Envío actualizado:', response.data);
      
      // Regresamos a la lista
      this.router.navigate(['/envios-list']);
    } catch (error) {
      console.error('Error al actualizar el envío:', error);
    }
  }
}