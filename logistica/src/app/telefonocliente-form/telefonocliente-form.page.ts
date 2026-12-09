import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { TelefonoclienteService, TelefonoclienteGuardar } from '../services/telefonocliente';
import { CatalogosService, Opcion } from '../services/catalogos';
import { TIPOS_TELEFONO } from '../services/opciones-cliente';

@Component({
  selector: 'app-telefonocliente-form',
  templateUrl: './telefonocliente-form.page.html',
  styleUrls: ['./telefonocliente-form.page.scss'],
  standalone: false,
})
export class TelefonoclienteFormPage implements OnInit {
  tiposTelefono = TIPOS_TELEFONO;
  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  opciones: Record<string, Opcion[]> = {};

  mensajesValidacion: Record<string, Record<string, string>> = {
    fkidcli: {
      required: 'Selecciona un cliente.'
    },
    telefono: {
      required: 'El teléfono es obligatorio.',
      maxlength: 'El teléfono no debe superar 20 caracteres.'
    },
    tipo_telefono: {
      required: 'Selecciona el tipo de teléfono.',
      maxlength: 'El tipo de teléfono no debe superar 50 caracteres.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private telefonoclienteService: TelefonoclienteService,
    private catalogosService: CatalogosService
  ) {}

  get esEdicion(): boolean {
    return this.id !== undefined;
  }

  async ngOnInit(): Promise<void> {
    this.crearFormulario();

    await Promise.all([
      this.cargarOpciones(),
      this.esEdicion ? this.cargarRegistro() : Promise.resolve()
    ]);
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      fkidcli: [null, [
        Validators.required
      ]],
      telefono: ['', [
        Validators.required,
        Validators.maxLength(20)
      ]],
      tipo_telefono: ['Móvil', [
        Validators.required,
        Validators.maxLength(50)
      ]]
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkidcli', 'clientes', 'idcliente', ['clinombre', 'cliapepat', 'cliapemat'])
    ]);
  }

  private async cargarCatalogo(
    control: string,
    coleccion: string,
    campoId: string,
    camposEtiqueta: string[]
  ): Promise<void> {
    try {
      this.opciones[control] = await firstValueFrom(
        this.catalogosService.opciones(coleccion, campoId, camposEtiqueta)
      );
    } catch (error) {
      console.error(`Error al cargar ${coleccion}:`, error);
      this.opciones[control] = [];
    }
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
      const registro = await firstValueFrom(this.telefonoclienteService.detalle(this.id));

      this.registroForm.patchValue({
        fkidcli: registro.fkidcli ?? null,
        telefono: registro.telefono ?? '',
        tipo_telefono: registro.tipo_telefono ?? ''
      });
    } catch (error) {
      console.error('Error al cargar el teléfono:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del teléfono. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: TelefonoclienteGuardar = {
      fkidcli: Number(valores.fkidcli),
      telefono: valores.telefono.trim(),
      tipo_telefono: valores.tipo_telefono.trim()
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.telefonoclienteService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.telefonoclienteService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Teléfono actualizado' : 'Teléfono guardado',
        message: this.esEdicion
          ? 'El teléfono fue actualizado correctamente.'
          : 'El teléfono fue registrado correctamente.',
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
          ? 'Error al actualizar el teléfono:'
          : 'Error al guardar el teléfono:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el teléfono. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el teléfono. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
