import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { SucursalesService, SucursalesGuardar } from '../services/sucursales';
import { CatalogosService, Opcion } from '../services/catalogos';
import { TIPOS_SUCURSAL } from '../services/opciones-sucursal';

@Component({
  selector: 'app-sucursales-form',
  templateUrl: './sucursales-form.page.html',
  styleUrls: ['./sucursales-form.page.scss'],
  standalone: false,
})
export class SucursalesFormPage implements OnInit {
  tiposSucursal = TIPOS_SUCURSAL;
  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  opciones: Record<string, Opcion[]> = {};

  mensajesValidacion: Record<string, Record<string, string>> = {
    nombresucursal: {
      required: 'El nombre es obligatorio.',
      maxlength: 'El nombre no debe superar 100 caracteres.'
    },
    tipo_sucursal: {
      required: 'Selecciona el tipo de sucursal.',
      maxlength: 'El tipo de sucursal no debe superar 100 caracteres.'
    },
    telefono: {
      maxlength: 'El teléfono no debe superar 20 caracteres.'
    },
    fkmun: {
      required: 'Selecciona un municipio.'
    },
    direcciontexto: {
      required: 'La dirección es obligatoria.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private sucursalesService: SucursalesService,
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
      nombresucursal: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      tipo_sucursal: ['Sucursal Operativa', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      telefono: ['', [
        Validators.maxLength(20)
      ]],
      fkmun: [null, [
        Validators.required
      ]],
      direcciontexto: ['', [
        Validators.required
      ]],
      activo: [true]
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkmun', 'municipios', 'idmunicipio', ['munnombre'])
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
      const registro = await firstValueFrom(this.sucursalesService.detalle(this.id));

      this.registroForm.patchValue({
        nombresucursal: registro.nombresucursal ?? '',
        tipo_sucursal: registro.tipo_sucursal ?? '',
        telefono: registro.telefono ?? '',
        fkmun: registro.fkmun ?? null,
        direcciontexto: registro.direcciontexto ?? '',
        activo: Boolean(registro.activo)
      });
    } catch (error) {
      console.error('Error al cargar la sucursal:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos de la sucursal. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: SucursalesGuardar = {
      nombresucursal: valores.nombresucursal.trim(),
      tipo_sucursal: valores.tipo_sucursal.trim(),
      telefono: valores.telefono?.trim() || null,
      fkmun: Number(valores.fkmun),
      direcciontexto: valores.direcciontexto.trim(),
      activo: Boolean(valores.activo)
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.sucursalesService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.sucursalesService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Sucursal actualizada' : 'Sucursal guardada',
        message: this.esEdicion
          ? 'La sucursal fue actualizada correctamente.'
          : 'La sucursal fue registrada correctamente.',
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
          ? 'Error al actualizar la sucursal:'
          : 'Error al guardar la sucursal:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar la sucursal. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar la sucursal. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
