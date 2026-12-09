import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { ClientesService, ClientesGuardar } from '../services/clientes';

@Component({
  selector: 'app-clientes-form',
  templateUrl: './clientes-form.page.html',
  styleUrls: ['./clientes-form.page.scss'],
  standalone: false,
})
export class ClientesFormPage implements OnInit {
  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;

  mensajesValidacion: Record<string, Record<string, string>> = {
    clinombre: {
      required: 'El nombre es obligatorio.',
      maxlength: 'El nombre no debe superar 100 caracteres.'
    },
    cliapepat: {
      required: 'El apellido paterno es obligatorio.',
      maxlength: 'El apellido paterno no debe superar 50 caracteres.'
    },
    cliapemat: {
      required: 'El apellido materno es obligatorio.',
      maxlength: 'El apellido materno no debe superar 50 caracteres.'
    },
    cliemail: {
      required: 'El correo electrónico es obligatorio.',
      email: 'Ingresa un correo electrónico válido.',
      maxlength: 'El correo electrónico no debe superar 150 caracteres.'
    },
    clirfc: {
      maxlength: 'El rFC no debe superar 13 caracteres.'
    },
    clicurp: {
      required: 'La cURP es obligatoria.',
      maxlength: 'La cURP no debe superar 18 caracteres.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private clientesService: ClientesService
  ) {}

  get esEdicion(): boolean {
    return this.id !== undefined;
  }

  async ngOnInit(): Promise<void> {
    this.crearFormulario();

    if (this.esEdicion) {
      await this.cargarRegistro();
    }
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      clinombre: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      cliapepat: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      cliapemat: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      cliemail: ['', [
        Validators.required,
        Validators.email,
        Validators.maxLength(150)
      ]],
      clirfc: ['', [
        Validators.maxLength(13)
      ]],
      clicurp: ['', [
        Validators.required,
        Validators.maxLength(18)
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
      const registro = await firstValueFrom(this.clientesService.detalle(this.id));

      this.registroForm.patchValue({
        clinombre: registro.clinombre ?? '',
        cliapepat: registro.cliapepat ?? '',
        cliapemat: registro.cliapemat ?? '',
        cliemail: registro.cliemail ?? '',
        clirfc: registro.clirfc ?? '',
        clicurp: registro.clicurp ?? '',
        activo: Boolean(registro.activo)
      });
    } catch (error) {
      console.error('Error al cargar el cliente:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del cliente. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: ClientesGuardar = {
      clinombre: valores.clinombre.trim(),
      cliapepat: valores.cliapepat.trim(),
      cliapemat: valores.cliapemat.trim(),
      cliemail: valores.cliemail.trim(),
      clirfc: valores.clirfc?.trim().toUpperCase() || null,
      clicurp: valores.clicurp.trim().toUpperCase(),
      activo: Boolean(valores.activo)
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.clientesService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.clientesService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Cliente actualizado' : 'Cliente guardado',
        message: this.esEdicion
          ? 'El cliente fue actualizado correctamente.'
          : 'El cliente fue registrado correctamente.',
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
          ? 'Error al actualizar el cliente:'
          : 'Error al guardar el cliente:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el cliente. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el cliente. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
