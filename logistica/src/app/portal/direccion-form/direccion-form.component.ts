import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { CatalogoMunicipios, DireccionPortal, PortalService } from '../../services/portal';
import { TIPOS_DOMICILIO } from '../../services/opciones-cliente';

// Agregar o editar una dirección del cliente de la sesión.
@Component({
  selector: 'app-direccion-form',
  templateUrl: './direccion-form.component.html',
  styleUrls: ['../completar-registro/completar-registro.component.scss'],
  standalone: false
})
export class DireccionFormComponent implements OnInit {
  @Input() direccion: DireccionPortal | null = null;

  tipos = TIPOS_DOMICILIO;
  catalogo: CatalogoMunicipios = { estados: [], municipios: [] };
  cargandoCatalogo = true;
  form!: FormGroup;
  enviando = false;
  mensaje = '';

  constructor(private fb: FormBuilder, private portal: PortalService, private modalController: ModalController) {}

  get esEdicion(): boolean { return !!this.direccion; }

  // Municipios del estado elegido.
  get municipios(): CatalogoMunicipios['municipios'] {
    const estado = Number(this.form.get('estado')?.value);
    return this.catalogo.municipios.filter(m => m.fkestado === estado);
  }

  async ngOnInit(): Promise<void> {
    const d = this.direccion;
    this.form = this.fb.group({
      tipo_domicilio: [d?.tipo_domicilio ?? 'Casa', Validators.required],
      calle: [d?.calle ?? '', [Validators.required, Validators.maxLength(150)]],
      numex: [d?.numex ?? '', [Validators.required, Validators.maxLength(20)]],
      numint: [d?.numint ?? '', Validators.maxLength(20)],
      colonia: [d?.colonia ?? '', [Validators.required, Validators.maxLength(150)]],
      codigopostal: [d?.codigopostal ?? '', [Validators.required, Validators.pattern('^[0-9]{5}$')]],
      estado: [d?.fkmunicipio?.fkestado?.idestado ?? null, Validators.required],
      fkmunicipio: [d?.fkmunicipio?.idmunicipio ?? null, Validators.required],
      referencias: [d?.referencias ?? '', [Validators.required, Validators.maxLength(500)]]
    });

    // Al cambiar de estado se limpia el municipio.
    this.form.get('estado')?.valueChanges.subscribe(() => this.form.get('fkmunicipio')?.setValue(null));

    try {
      this.catalogo = await this.portal.catalogoMunicipios();
    } catch {
      this.mensaje = 'No se pudo cargar la lista de estados y municipios.';
    } finally {
      this.cargandoCatalogo = false;
    }
  }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && c.touched;
  }

  soloDigitosCp(event: Event): void {
    const valor = String((event as CustomEvent<{ value?: string | null }>).detail?.value ?? '');
    const limpio = valor.replace(/[^0-9]/g, '').slice(0, 5);
    if (limpio !== valor) this.form.get('codigopostal')?.setValue(limpio);
  }

  cerrar(): void { void this.modalController.dismiss({ guardado: false }); }

  async guardar(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.enviando = true;
    this.mensaje = '';
    const v = this.form.value;
    try {
      const mensaje = await this.portal.guardarDireccion({
        id: this.direccion?.iddircliente,
        tipo_domicilio: v.tipo_domicilio,
        calle: v.calle,
        numex: v.numex,
        numint: v.numint || null,
        colonia: v.colonia,
        codigopostal: v.codigopostal,
        fkmunicipio: Number(v.fkmunicipio),
        referencias: v.referencias
      });
      await this.modalController.dismiss({ guardado: true, mensaje });
    } catch (error) {
      this.mensaje = error instanceof Error && error.message ? error.message : 'No fue posible guardar la dirección.';
    } finally {
      this.enviando = false;
    }
  }
}
