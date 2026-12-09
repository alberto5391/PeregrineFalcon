import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { HistorialrastreoService, HistorialrastreoGuardar } from '../services/historialrastreo';
import { CatalogosService, Opcion } from '../services/catalogos';
import { ESTADOS_ENVIO } from '../services/estados-envio';

// Fecha local "yyyy-MM-ddTHH:mm" para el input datetime-local.
function fechaLocal(fecha: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}T${p(fecha.getHours())}:${p(fecha.getMinutes())}`;
}

// El evento debe decir dónde ocurrió: una sucursal o una ubicación escrita.
function lugarRequerido(grupo: AbstractControl): ValidationErrors | null {
  const sucursal = grupo.get('fksucursal')?.value;
  const ubicacion = String(grupo.get('ubicacion')?.value ?? '').trim();
  return sucursal || ubicacion ? null : { lugar: true };
}

@Component({
  selector: 'app-historialrastreo-form',
  templateUrl: './historialrastreo-form.page.html',
  styleUrls: ['./historialrastreo-form.page.scss'],
  standalone: false,
})
export class HistorialrastreoFormPage implements OnInit {
  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  opciones: Record<string, Opcion[]> = {};
  estados = ESTADOS_ENVIO;

  mensajesValidacion: Record<string, Record<string, string>> = {
    fkenvio: {
      required: 'Selecciona un envío.'
    },
    estado: {
      required: 'Selecciona el estado.'
    },
    ubicacion: {
      maxlength: 'La ubicación no debe superar 150 caracteres.'
    },
    fechaevento: {
      required: 'La fecha del evento es obligatoria.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private historialrastreoService: HistorialrastreoService,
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
      fkenvio: [null, [
        Validators.required
      ]],
      estado: ['', [
        Validators.required
      ]],
      fksucursal: [null],
      ubicacion: ['', [
        Validators.maxLength(150)
      ]],
      comentarios: [''],
      fechaevento: [fechaLocal(new Date()), [
        Validators.required
      ]]
    }, { validators: lugarRequerido });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkenvio', 'envios', 'idenvio', ['numeroguia', 'estado_actual']),
      this.cargarCatalogo('fksucursal', 'sucursales', 'idsucursal', ['nombresucursal'])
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

  get errorLugar(): string {
    const tocado = ['fksucursal', 'ubicacion'].some(c => this.registroForm.get(c)?.touched);
    return this.registroForm.hasError('lugar') && tocado
      ? 'Elige una sucursal o escribe la ubicación.'
      : '';
  }

  private async cargarRegistro(): Promise<void> {
    if (this.id === undefined) {
      return;
    }

    this.cargando = true;

    try {
      const registro = await firstValueFrom(this.historialrastreoService.detalle(this.id));

      this.registroForm.patchValue({
        fkenvio: registro.fkenvio ?? null,
        estado: registro.estado ?? '',
        fksucursal: registro.fksucursal ?? null,
        ubicacion: registro.ubicacion ?? '',
        comentarios: registro.comentarios ?? '',
        fechaevento: registro.fechaevento ? fechaLocal(new Date(registro.fechaevento)) : fechaLocal(new Date())
      });
    } catch (error) {
      console.error('Error al cargar el evento de rastreo:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del evento de rastreo. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: HistorialrastreoGuardar = {
      fkenvio: Number(valores.fkenvio),
      estado: valores.estado,
      fksucursal: valores.fksucursal ? Number(valores.fksucursal) : null,
      ubicacion: valores.ubicacion?.trim() || null,
      comentarios: valores.comentarios?.trim() || null,
      fechaevento: new Date(valores.fechaevento).toISOString()
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.historialrastreoService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.historialrastreoService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Evento de rastreo actualizado' : 'Evento de rastreo guardado',
        message: this.esEdicion
          ? 'El evento de rastreo fue actualizado correctamente.'
          : 'El evento de rastreo fue registrado y el estado del envío se actualizó.',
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
          ? 'Error al actualizar el evento de rastreo:'
          : 'Error al guardar el evento de rastreo:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el evento de rastreo. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el evento de rastreo. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
