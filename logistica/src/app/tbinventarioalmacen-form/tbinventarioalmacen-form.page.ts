import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { TbinventarioalmacenService, TbinventarioalmacenGuardar } from '../services/tbinventarioalmacen';
import { CatalogosService, Opcion } from '../services/catalogos';
import { ESTADOS_PAQUETE_ALMACEN } from '../services/opciones-operacion';

@Component({
  selector: 'app-tbinventarioalmacen-form',
  templateUrl: './tbinventarioalmacen-form.page.html',
  styleUrls: ['./tbinventarioalmacen-form.page.scss'],
  standalone: false,
})
export class TbinventarioalmacenFormPage implements OnInit {
  estadosPaquete = ESTADOS_PAQUETE_ALMACEN;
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
    fksucursal: {
      required: 'Selecciona una sucursal.'
    },
    estado_paquete: {
      required: 'Selecciona el estado del paquete.',
      maxlength: 'El estado del paquete no debe superar 100 caracteres.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private tbinventarioalmacenService: TbinventarioalmacenService,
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
      fksucursal: [null, [
        Validators.required
      ]],
      estado_paquete: ['Recibido', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      fechasalida: ['']
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkenvio', 'envios', 'idenvio', ['numeroguia']),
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

  private async cargarRegistro(): Promise<void> {
    if (this.id === undefined) {
      return;
    }

    this.cargando = true;

    try {
      const registro = await firstValueFrom(this.tbinventarioalmacenService.detalle(this.id));

      this.registroForm.patchValue({
        fkenvio: registro.fkenvio ?? null,
        fksucursal: registro.fksucursal ?? null,
        estado_paquete: registro.estado_paquete ?? '',
        fechasalida: registro.fechasalida ? String(registro.fechasalida).slice(0, 16) : ''
      });
    } catch (error) {
      console.error('Error al cargar el registro de inventario:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del registro de inventario. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: TbinventarioalmacenGuardar = {
      fkenvio: Number(valores.fkenvio),
      fksucursal: Number(valores.fksucursal),
      estado_paquete: valores.estado_paquete.trim(),
      fechasalida: valores.fechasalida || null
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.tbinventarioalmacenService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.tbinventarioalmacenService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Registro de inventario actualizado' : 'Registro de inventario guardado',
        message: this.esEdicion
          ? 'El registro de inventario fue actualizado correctamente.'
          : 'El registro de inventario fue registrado correctamente.',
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
          ? 'Error al actualizar el registro de inventario:'
          : 'Error al guardar el registro de inventario:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el registro de inventario. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el registro de inventario. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
