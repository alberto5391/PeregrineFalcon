import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import {
  EnviosService, EnviosGuardar, Paquete, PaqueteGuardar,
  decimales, pesoTotal, volumen, volumenTotal
} from '../services/envios';
import { ImagenesService } from '../services/imagenes';
import { CatalogosService, Opcion } from '../services/catalogos';
import { ESTADOS_ENVIO } from '../services/estados-envio';
import { CATEGORIAS_PAQUETE, TIPOS_CUIDADO } from '../services/contenido-envio';

@Component({
  selector: 'app-envios-form',
  templateUrl: './envios-form.page.html',
  styleUrls: ['./envios-form.page.scss'],
  standalone: false,
})
export class EnviosFormPage implements OnInit, OnDestroy {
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
  estados = ESTADOS_ENVIO;
  categorias = CATEGORIAS_PAQUETE;
  cuidados = TIPOS_CUIDADO;

  // Manual 19: IDs de los paquetes que tenía el envío al abrir la edición.
  paquetesAnteriores: number[] = [];
  mensajePaquetes = '';

  mensajesValidacion: Record<string, Record<string, string>> = {
    numeroguia: {
      required: 'El número de guía es obligatorio.',
      maxlength: 'El número de guía no debe superar 10 caracteres.'
    },
    fkcliente: {
      required: 'Selecciona un cliente.'
    },
    fkdireccionorigen: {
      required: 'Selecciona una dirección de origen.'
    },
    fkdirecciondestino: {
      required: 'Selecciona una dirección de destino.'
    },
    categoria_paquete: {
      required: 'Selecciona la categoría del paquete.',
      maxlength: 'La categoría del paquete no debe superar 100 caracteres.'
    },
    tipo_cuidado: {
      required: 'Selecciona el tipo de cuidado.',
      maxlength: 'El tipo de cuidado no debe superar 100 caracteres.'
    },
    estado_actual: {
      required: 'Selecciona el estado actual.'
    },
    costoenvio: {
      required: 'El costo de envío es obligatorio.',
      min: 'El costo de envío debe ser igual o mayor que 0.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private enviosService: EnviosService,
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
      this.esEdicion ? this.cargarRegistro() : this.nuevaGuia()
    ]);
  }

  // ---- Número de guía: se genera solo, aleatorio y sin repetirse ----
  generandoGuia = false;

  async nuevaGuia(): Promise<void> {
    this.generandoGuia = true;
    try {
      this.registroForm.patchValue({ numeroguia: await this.enviosService.generarGuia() });
    } catch (error) {
      console.error('Error al generar el número de guía:', error);
      this.registroForm.patchValue({ numeroguia: '' });
    } finally {
      this.generandoGuia = false;
    }
  }

  // Directus responde RECORD_NOT_UNIQUE si se repite algún valor único. Con MariaDB no indica
  // el campo, así que se confirma consultando si la guía ya está ocupada (puede ser un código de barras).
  private async guiaRepetida(error: unknown, guia: string): Promise<boolean> {
    const codigo = (error as any)?.response?.data?.errors?.[0]?.extensions?.code;
    if (codigo !== 'RECORD_NOT_UNIQUE') return false;
    try { return await this.enviosService.guiaExiste(guia); } catch { return false; }
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      numeroguia: ['', [
        Validators.required,
        Validators.maxLength(10)
      ]],
      fkcliente: [null, [
        Validators.required
      ]],
      fkdireccionorigen: [null, [
        Validators.required
      ]],
      fkdirecciondestino: [null, [
        Validators.required
      ]],
      categoria_paquete: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      tipo_cuidado: ['Estándar / Sin Cuidados Especiales', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      estado_actual: ['Pendiente de Preparación', [
        Validators.required
      ]],
      fkvehiculo: [null],
      fkchofer: [null],
      costoenvio: ['', [
        Validators.required,
        Validators.min(0)
      ]],
      fechadeentrega: [''],
      paquetes: this.formBuilder.array([])
    });

    // Un envío nuevo empieza con un renglón de paquete vacío.
    if (!this.esEdicion) {
      this.agregarPaquete();
    }
  }

  // ---- Renglones de paquetes (FormArray) ----
  get paquetesFA(): FormArray {
    return this.registroForm.get('paquetes') as FormArray;
  }

  agregarPaquete(paquete?: Paquete): void {
    const medida = [Validators.required, Validators.min(0.01), Validators.pattern(/^\d{1,6}(\.\d{1,2})?$/)];
    this.paquetesFA.push(this.formBuilder.group({
      idpaquete: [paquete?.idpaquete ?? null],
      codigobarras: [paquete?.codigobarras ?? '', Validators.maxLength(50)],
      largocm: [paquete?.largocm ?? '', medida],
      anchocm: [paquete?.anchocm ?? '', medida],
      altocm: [paquete?.altocm ?? '', medida],
      pesokg: [paquete?.pesokg ?? '', medida],
      descripcion: [paquete?.descripcion ?? '', Validators.maxLength(200)]
    }));
    this.mensajePaquetes = '';
  }

  // Solo lo retira del borrador; la baja se envía al guardar el envío.
  quitarPaquete(indice: number): void {
    this.paquetesFA.removeAt(indice);
  }

  volumenFila(indice: number): string {
    try { return volumen(this.paquetesFA.at(indice).getRawValue()).toFixed(3); } catch { return '—'; }
  }

  get pesoTotalTexto(): string {
    try { return decimales(pesoTotal(this.paquetesFA.getRawValue())); } catch { return '—'; }
  }

  get volumenTotalTexto(): string {
    try { return volumenTotal(this.paquetesFA.getRawValue()).toFixed(3); } catch { return '—'; }
  }

  errorPaquete(indice: number, campo: string): boolean {
    const control = this.paquetesFA.at(indice).get(campo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkcliente', 'clientes', 'idcliente', ['clinombre', 'cliapepat', 'cliapemat']),
      this.cargarCatalogo('fkdireccionorigen', 'direccioncliente', 'iddircliente', ['calle', 'numex', 'colonia']),
      this.cargarCatalogo('fkdirecciondestino', 'direccioncliente', 'iddircliente', ['calle', 'numex', 'colonia']),
      this.cargarCatalogo('fkvehiculo', 'flotas', 'idvehiculo', ['placa', 'marca']),
      this.cargarCatalogo('fkchofer', 'choferes', 'idchofer', ['nombrechofer', 'apellidopat'])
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
      const registro = await firstValueFrom(this.enviosService.detalle(this.id));

      this.imagenId = registro.imagen ?? null;
      if (this.imagenId) {
        try { this.mostrarImagen(await this.imagenesService.obtener(this.imagenId)); }
        catch { this.mensajeImagen = 'No fue posible cargar la imagen actual.'; }
      }

      this.registroForm.patchValue({
        numeroguia: registro.numeroguia ?? '',
        fkcliente: registro.fkcliente ?? null,
        fkdireccionorigen: registro.fkdireccionorigen ?? null,
        fkdirecciondestino: registro.fkdirecciondestino ?? null,
        categoria_paquete: registro.categoria_paquete ?? '',
        tipo_cuidado: registro.tipo_cuidado ?? '',
        estado_actual: registro.estado_actual ?? '',
        fkvehiculo: registro.fkvehiculo ?? null,
        fkchofer: registro.fkchofer ?? null,
        costoenvio: registro.costoenvio ?? '',
        fechadeentrega: registro.fechadeentrega ? String(registro.fechadeentrega).slice(0, 16) : ''
      });

      // Carga los paquetes guardados y recuerda sus IDs para calcular las bajas.
      this.paquetesFA.clear();
      this.paquetesAnteriores = (registro.paquetes ?? []).map(p => p.idpaquete);
      for (const paquete of registro.paquetes ?? []) {
        this.agregarPaquete(paquete);
      }
    } catch (error) {
      console.error('Error al cargar el envío:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del envío. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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
    this.mensajePaquetes = '';
    if (this.registroForm.invalid || !this.paquetesFA.length) {
      this.registroForm.markAllAsTouched();
      if (!this.paquetesFA.length) {
        this.mensajePaquetes = 'Agrega al menos un paquete.';
      } else if (this.paquetesFA.invalid) {
        this.mensajePaquetes = 'Revisa los paquetes: medidas y peso mayores que cero, con hasta dos decimales.';
      }
      return;
    }

    this.guardando = true;

    const valores = this.registroForm.value;

    const registro: EnviosGuardar = {
      numeroguia: valores.numeroguia.trim().toUpperCase(),
      fkcliente: Number(valores.fkcliente),
      fkdireccionorigen: Number(valores.fkdireccionorigen),
      fkdirecciondestino: Number(valores.fkdirecciondestino),
      categoria_paquete: valores.categoria_paquete.trim(),
      tipo_cuidado: valores.tipo_cuidado.trim(),
      estado_actual: valores.estado_actual,
      fkvehiculo: valores.fkvehiculo === '' || valores.fkvehiculo === null ? null : Number(valores.fkvehiculo),
      fkchofer: valores.fkchofer === '' || valores.fkchofer === null ? null : Number(valores.fkchofer),
      costoenvio: Number(valores.costoenvio),
      fechadeentrega: valores.fechadeentrega || null
    };

    try {
      // Paquetes: arreglo al crear; create/update/delete al editar (una sola petición).
      const paquetes: PaqueteGuardar[] = this.paquetesFA.getRawValue().map((p: any) => ({
        ...(p.idpaquete ? { idpaquete: Number(p.idpaquete) } : {}),
        codigobarras: String(p.codigobarras ?? '').trim().toUpperCase() || null,
        largocm: String(p.largocm),
        anchocm: String(p.anchocm),
        altocm: String(p.altocm),
        pesokg: String(p.pesokg),
        descripcion: String(p.descripcion ?? '').trim() || null
      }));
      registro.paquetes = this.enviosService.prepararPaquetes(paquetes, this.esEdicion, this.paquetesAnteriores);

      if (this.archivoImagen) {
        this.imagenId = await this.imagenesService.subir(this.archivoImagen);
        this.archivoImagen = null;
      }
      if (this.imagenId) registro.imagen = this.imagenId;

      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.enviosService.actualizar(this.id, registro));
      } else {
        // Si la guía se ocupó justo antes de guardar, se genera otra y se reintenta.
        for (let intento = 1; ; intento++) {
          try {
            await firstValueFrom(this.enviosService.crear(registro));
            break;
          } catch (error) {
            if (intento >= 3 || !(await this.guiaRepetida(error, registro.numeroguia))) throw error;
            registro.numeroguia = await this.enviosService.generarGuia();
            this.registroForm.patchValue({ numeroguia: registro.numeroguia });
          }
        }
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Envío actualizado' : 'Envío guardado',
        message: this.esEdicion
          ? 'El envío fue actualizado correctamente.'
          : `El envío fue registrado con la guía ${registro.numeroguia}.`,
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
          ? 'Error al actualizar el envío:'
          : 'Error al guardar el envío:',
        error
      );

      // Errores propios (validación de paquetes) muestran su mensaje; los de la API, uno general.
      const propio = error instanceof Error && !(error as any).response;
      const alerta = await this.alertController.create({
        header: 'Error',
        message: propio
          ? (error as Error).message
          : this.esEdicion
          ? 'No fue posible actualizar el envío. Revisa los datos, códigos de barras repetidos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el envío. Revisa los datos, códigos de barras repetidos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
