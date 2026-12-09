import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { DireccionclienteService, DireccionclienteGuardar } from '../services/direccioncliente';
import { CatalogosService, Opcion } from '../services/catalogos';
import { TIPOS_DOMICILIO } from '../services/opciones-cliente';

@Component({
  selector: 'app-direccioncliente-form',
  templateUrl: './direccioncliente-form.page.html',
  styleUrls: ['./direccioncliente-form.page.scss'],
  standalone: false,
})
export class DireccionclienteFormPage implements OnInit {
  tiposDomicilio = TIPOS_DOMICILIO;
  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  opciones: Record<string, Opcion[]> = {};

  mensajesValidacion: Record<string, Record<string, string>> = {
    fkcli: {
      required: 'Selecciona un cliente.'
    },
    tipo_domicilio: {
      required: 'Selecciona el tipo de domicilio.',
      maxlength: 'El tipo de domicilio no debe superar 50 caracteres.'
    },
    calle: {
      required: 'La calle es obligatoria.',
      maxlength: 'La calle no debe superar 150 caracteres.'
    },
    numex: {
      required: 'El número exterior es obligatorio.',
      maxlength: 'El número exterior no debe superar 20 caracteres.'
    },
    numint: {
      maxlength: 'El número interior no debe superar 20 caracteres.'
    },
    colonia: {
      required: 'La colonia es obligatoria.',
      maxlength: 'La colonia no debe superar 150 caracteres.'
    },
    codigopostal: {
      required: 'El código postal es obligatorio.',
      maxlength: 'El código postal no debe superar 10 caracteres.'
    },
    fkmunicipio: {
      required: 'Selecciona un municipio.'
    },
    referencias: {
      required: 'El referencias es obligatorio.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private direccionclienteService: DireccionclienteService,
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
      fkcli: [null, [
        Validators.required
      ]],
      tipo_domicilio: ['Casa', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      calle: ['', [
        Validators.required,
        Validators.maxLength(150)
      ]],
      numex: ['', [
        Validators.required,
        Validators.maxLength(20)
      ]],
      numint: ['', [
        Validators.maxLength(20)
      ]],
      colonia: ['', [
        Validators.required,
        Validators.maxLength(150)
      ]],
      codigopostal: ['', [
        Validators.required,
        Validators.maxLength(10)
      ]],
      fkmunicipio: [null, [
        Validators.required
      ]],
      referencias: ['', [
        Validators.required
      ]]
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkcli', 'clientes', 'idcliente', ['clinombre', 'cliapepat', 'cliapemat']),
      this.cargarCatalogo('fkmunicipio', 'municipios', 'idmunicipio', ['munnombre'])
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
      const registro = await firstValueFrom(this.direccionclienteService.detalle(this.id));

      this.registroForm.patchValue({
        fkcli: registro.fkcli ?? null,
        tipo_domicilio: registro.tipo_domicilio ?? '',
        calle: registro.calle ?? '',
        numex: registro.numex ?? '',
        numint: registro.numint ?? '',
        colonia: registro.colonia ?? '',
        codigopostal: registro.codigopostal ?? '',
        fkmunicipio: registro.fkmunicipio ?? null,
        referencias: registro.referencias ?? ''
      });
    } catch (error) {
      console.error('Error al cargar la dirección:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos de la dirección. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: DireccionclienteGuardar = {
      fkcli: Number(valores.fkcli),
      tipo_domicilio: valores.tipo_domicilio.trim(),
      calle: valores.calle.trim(),
      numex: valores.numex.trim(),
      numint: valores.numint?.trim() || null,
      colonia: valores.colonia.trim(),
      codigopostal: valores.codigopostal.trim(),
      fkmunicipio: Number(valores.fkmunicipio),
      referencias: valores.referencias.trim()
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.direccionclienteService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.direccionclienteService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Dirección actualizada' : 'Dirección guardada',
        message: this.esEdicion
          ? 'La dirección fue actualizada correctamente.'
          : 'La dirección fue registrada correctamente.',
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
          ? 'Error al actualizar la dirección:'
          : 'Error al guardar la dirección:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar la dirección. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar la dirección. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
