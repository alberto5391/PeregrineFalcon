import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { PagosService, PagosGuardar } from '../services/pagos';
import { ImagenesService } from '../services/imagenes';
import { CatalogosService, Opcion } from '../services/catalogos';
import { METODOS_PAGO, ESTADOS_PAGO } from '../services/opciones-pago';

@Component({
  selector: 'app-pagos-form',
  templateUrl: './pagos-form.page.html',
  styleUrls: ['./pagos-form.page.scss'],
  standalone: false,
})
export class PagosFormPage implements OnInit, OnDestroy {
  metodos = METODOS_PAGO;
  estadosPago = ESTADOS_PAGO;
  archivoImagen: File | null = null;
  imagenId: string | null = null;
  imagenUrl = '';
  mensajeImagen = '';

  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  opciones: Record<string, Opcion[]> = {};

  mensajesValidacion: Record<string, Record<string, string>> = {
    fkenvio: {
      required: 'Selecciona un envío.'
    },
    monto: {
      required: 'El monto es obligatorio.',
      min: 'El monto debe ser mayor que cero.'
    },
    metodo_pago: {
      required: 'Selecciona el método de pago.',
      maxlength: 'El método de pago no debe superar 100 caracteres.'
    },
    estado_pago: {
      required: 'Selecciona el estado del pago.',
      maxlength: 'El estado del pago no debe superar 100 caracteres.'
    },
    foliotransaccion: {
      maxlength: 'El folio de transacción no debe superar 50 caracteres.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private pagosService: PagosService,
    private catalogosService: CatalogosService,
    private imagenesService: ImagenesService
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
      monto: ['', [
        Validators.required,
        Validators.min(0.01)
      ]],
      metodo_pago: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      estado_pago: ['Pendiente', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      foliotransaccion: ['', [
        Validators.maxLength(50)
      ]]
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkenvio', 'envios', 'idenvio', ['numeroguia'])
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

  onImagenSeleccionada(event: Event): void {
    this.archivoImagen = (event.target as HTMLInputElement).files?.[0] ?? null;
    if (this.archivoImagen) {
      this.mensajeImagen = '';
      this.mostrarImagen(this.archivoImagen);
    }
  }

  private mostrarImagen(archivo: Blob): void {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
    this.imagenUrl = URL.createObjectURL(archivo);
  }

  ngOnDestroy(): void {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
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
      const registro = await firstValueFrom(this.pagosService.detalle(this.id));

      this.imagenId = registro.imagen ?? null;
      if (this.imagenId) {
        try { this.mostrarImagen(await this.imagenesService.obtener(this.imagenId)); }
        catch { this.mensajeImagen = 'No fue posible cargar la imagen actual.'; }
      }

      this.registroForm.patchValue({
        fkenvio: registro.fkenvio ?? null,
        monto: registro.monto ?? '',
        metodo_pago: registro.metodo_pago ?? '',
        estado_pago: registro.estado_pago ?? '',
        foliotransaccion: registro.foliotransaccion ?? ''
      });
    } catch (error) {
      console.error('Error al cargar el pago:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del pago. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: PagosGuardar = {
      fkenvio: Number(valores.fkenvio),
      monto: Number(valores.monto),
      metodo_pago: valores.metodo_pago.trim(),
      estado_pago: valores.estado_pago.trim(),
      foliotransaccion: valores.foliotransaccion?.trim() || null
    };

    try {
      if (this.archivoImagen) {
        this.imagenId = await this.imagenesService.subir(this.archivoImagen);
        this.archivoImagen = null;
      }
      if (this.imagenId) registro.imagen = this.imagenId;

      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.pagosService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.pagosService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Pago actualizado' : 'Pago guardado',
        message: this.esEdicion
          ? 'El pago fue actualizado correctamente.'
          : 'El pago fue registrado correctamente.',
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
          ? 'Error al actualizar el pago:'
          : 'Error al guardar el pago:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el pago. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el pago. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
