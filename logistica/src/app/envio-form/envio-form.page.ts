import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import axios from 'axios';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-envio-form',
  templateUrl: './envio-form.page.html',
  styleUrls: ['./envio-form.page.scss'],
  standalone: false
})
export class EnvioFormPage implements OnInit {
    
  nuevoEnvio = {
    numeroguia: '',
    fkcliente: 1, 
    fkdireccionorigen: 1, 
    fkdirecciondestino: 2, 
    categoria_paquete: 'Electrónica y Computación',
    tipo_cuidado: 'Estándar / Sin Cuidados Especiales',
    estado_actual: 'Pendiente de Preparación',
    costoenvio: null
  };

  constructor(private router: Router) {}

  ngOnInit() {}

  async guardarEnvio() {
    try {
      const response = await axios.post(`${environment.apiUrl}/items/envios`, this.nuevoEnvio);
      console.log('Envío creado:', response.data);
      
      this.router.navigate(['/envios-list']);
    } catch (error) {
      console.error('Error al crear el envío:', error);
    }
  }
}