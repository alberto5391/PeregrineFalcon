import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { EstadosService, EstadosGuardar, generarClaveEstado } from '../services/estados';

@Component({
  selector: 'app-estados-form',
  templateUrl: './estados-form.page.html',
  styleUrls: ['./estados-form.page.scss'],
  standalone: false,
})
export class EstadosFormPage implements OnInit {
  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  // Claves ocupadas por otros estados; la clave se genera sola a partir del nombre.
  private clavesUsadas = new Set<string>();

  mensajesValidacion: Record<string, Record<string, string>> = {
    estadonombre: {
      required: 'El nombre es obligatorio.',
      maxlength: 'El nombre no debe superar 100 caracteres.'
    },
    estadoclave: {
      required: 'Escribe el nombre para generar la clave.',
      maxlength: 'La clave no debe superar 5 caracteres.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private estadosService: EstadosService
  ) {}

  get esEdicion(): boolean {
    return this.id !== undefined;
  }

  async ngOnInit(): Promise<void> {
    this.crearFormulario();

    if (this.esEdicion) {
      await this.cargarRegistro();
    }

    try {
      this.clavesUsadas = await firstValueFrom(this.estadosService.clavesUsadas(this.id));
    } catch (error) {
      console.error('No se pudieron leer las claves existentes:', error);
    }

    // Cada cambio en el nombre recalcula la clave en MAYÚSCULAS.
    this.registroForm.get('estadonombre')?.valueChanges.subscribe(nombre => {
      this.registroForm.get('estadoclave')?.setValue(generarClaveEstado(nombre ?? '', this.clavesUsadas));
    });
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      estadonombre: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      estadoclave: ['', [
        Validators.required,
        Validators.maxLength(5)
      ]],
      activo: [true]
    });
  }

  getError(controlName: string): string {
    const control = this.registroForm.get(controlName);

    if (!control || !control.errors || !(control.touched || control.dirty)) {
      return '';
    }

    const tipoError = Object.keys(control.errors)[0];

    return this.mensajesValidacion[controlName]?.[tipoError]
      ?? 'El valor ingresado no es válido.';
  }

  private async cargarRegistro(): Promise<void> {
    if (this.id === undefined) {
      return;
    }

    this.cargando = true;

    try {
      const registro = await firstValueFrom(this.estadosService.detalle(this.id));

      this.registroForm.patchValue({
        estadonombre: registro.estadonombre ?? '',
        estadoclave: registro.estadoclave ?? '',
        activo: Boolean(registro.activo)
      });
    } catch (error) {
      console.error('Error al cargar el estado:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del estado. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.cargando = false;
    }
  }

  async cerrarModal(): Promise<void> {
    await this.modalController.dismiss({
      guardado: false
    });
  }

  async guardar(): Promise<void> {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.guardando = true;

    const valores = this.registroForm.value;

    const registro: EstadosGuardar = {
      estadonombre: valores.estadonombre.trim(),
      estadoclave: valores.estadoclave.trim().toUpperCase(),
      activo: Boolean(valores.activo)
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.estadosService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.estadosService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Estado actualizado' : 'Estado guardado',
        message: this.esEdicion
          ? 'El estado fue actualizado correctamente.'
          : 'El estado fue registrado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.modalController.dismiss({
        guardado: true
      });
    } catch (error) {
      console.error(
        this.esEdicion
          ? 'Error al actualizar el estado:'
          : 'Error al guardar el estado:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el estado. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el estado. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
