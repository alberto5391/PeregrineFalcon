import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { MunicipiosService, MunicipiosGuardar, generarClaveMunicipio } from '../services/municipios';
import { EstadosService } from '../services/estados';
import { CatalogosService, Opcion } from '../services/catalogos';

@Component({
  selector: 'app-municipios-form',
  templateUrl: './municipios-form.page.html',
  styleUrls: ['./municipios-form.page.scss'],
  standalone: false,
})
export class MunicipiosFormPage implements OnInit {
  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  // Datos para generar la clave automáticamente según el estado elegido.
  private municipiosRegistrados: { idmunicipio: number; munclave: string; fkestado: number }[] = [];
  private clavesEstado = new Map<number, string>();
  opciones: Record<string, Opcion[]> = {};

  mensajesValidacion: Record<string, Record<string, string>> = {
    munnombre: {
      required: 'El nombre es obligatorio.',
      maxlength: 'El nombre no debe superar 100 caracteres.'
    },
    munclave: {
      required: 'Elige el estado para generar la clave.',
      maxlength: 'La clave no debe superar 5 caracteres.'
    },
    fkestado: {
      required: 'Selecciona un estado.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private municipiosService: MunicipiosService,
    private catalogosService: CatalogosService,
    private estadosService: EstadosService
  ) {}

  get esEdicion(): boolean {
    return this.id !== undefined;
  }

  async ngOnInit(): Promise<void> {
    this.crearFormulario();

    await Promise.all([
      this.cargarOpciones(),
      this.cargarClaves(),
      this.esEdicion ? this.cargarRegistro() : Promise.resolve()
    ]);

    // Al elegir (o cambiar) el estado se genera la clave en MAYÚSCULAS.
    this.registroForm.get('fkestado')?.valueChanges.subscribe(() => this.generarClave());
  }

  private async cargarClaves(): Promise<void> {
    try {
      const [municipios, estados] = await Promise.all([
        firstValueFrom(this.municipiosService.claves()),
        firstValueFrom(this.estadosService.listado<{ idestado: number; estadoclave: string }>(1, -1, '', 'idestado,estadoclave'))
      ]);
      this.municipiosRegistrados = municipios.filter(m => m.idmunicipio !== this.id);
      estados.forEach(e => this.clavesEstado.set(e.idestado, e.estadoclave ?? ''));
    } catch (error) {
      console.error('No se pudieron leer las claves existentes:', error);
    }
  }

  private generarClave(): void {
    const idEstado = Number(this.registroForm.get('fkestado')?.value);
    const control = this.registroForm.get('munclave');
    if (!control) return;
    if (!idEstado) { control.setValue(''); return; }

    const usadas = new Set(this.municipiosRegistrados.map(m => (m.munclave ?? '').trim().toUpperCase()));
    const delEstado = this.municipiosRegistrados
      .filter(m => m.fkestado === idEstado)
      .map(m => (m.munclave ?? '').trim().toUpperCase());
    control.setValue(generarClaveMunicipio(this.clavesEstado.get(idEstado) ?? '', delEstado, usadas));
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      munnombre: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      munclave: ['', [
        Validators.required,
        Validators.maxLength(5)
      ]],
      fkestado: [null, [
        Validators.required
      ]],
      activo: [true]
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkestado', 'estados', 'idestado', ['estadonombre'])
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
      const registro = await firstValueFrom(this.municipiosService.detalle(this.id));

      this.registroForm.patchValue({
        munnombre: registro.munnombre ?? '',
        munclave: registro.munclave ?? '',
        fkestado: registro.fkestado ?? null,
        activo: Boolean(registro.activo)
      });
    } catch (error) {
      console.error('Error al cargar el municipio:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del municipio. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: MunicipiosGuardar = {
      munnombre: valores.munnombre.trim(),
      munclave: valores.munclave.trim().toUpperCase(),
      fkestado: Number(valores.fkestado),
      activo: Boolean(valores.activo)
    };

    try {
      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.municipiosService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.municipiosService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Municipio actualizado' : 'Municipio guardado',
        message: this.esEdicion
          ? 'El municipio fue actualizado correctamente.'
          : 'El municipio fue registrado correctamente.',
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
          ? 'Error al actualizar el municipio:'
          : 'Error al guardar el municipio:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el municipio. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el municipio. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
