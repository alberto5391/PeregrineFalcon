import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { ClientePortal, PortalService } from '../../services/portal';

// Mismos formatos que valida el flujo app-completar-registro.
export const PATRON_CURP = '^[A-Z][AEIOUX][A-Z]{2}[0-9]{6}[HM][A-Z]{5}[A-Z0-9][0-9]$';
export const PATRON_RFC = '^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$';

// Formulario (modal) para que una cuenta nueva complete su registro de cliente.
@Component({
  selector: 'app-completar-registro',
  templateUrl: './completar-registro.component.html',
  styleUrls: ['./completar-registro.component.scss'],
  standalone: false
})
export class CompletarRegistroComponent implements OnInit {
  // Datos de la cuenta para prellenar.
  @Input() correo = '';
  @Input() nombre = '';
  @Input() apellidos = '';
  // Si llega, el formulario edita los datos del cliente en lugar de crear el registro.
  @Input() cliente: ClientePortal | null = null;

  get esEdicion(): boolean { return !!this.cliente; }

  form!: FormGroup;
  enviando = false;
  mensaje = '';

  constructor(private fb: FormBuilder, private portal: PortalService, private modalController: ModalController) {}

  ngOnInit(): void {
    // "Rodríguez Gerónimo" -> paterno "Rodríguez", materno "Gerónimo".
    const [paterno = '', ...resto] = this.apellidos.trim().split(/\s+/).filter(Boolean);
    const c = this.cliente;
    this.form = this.fb.group({
      clinombre: [c?.clinombre ?? this.nombre.trim(), [Validators.required, Validators.maxLength(100)]],
      cliapepat: [c?.cliapepat ?? paterno, [Validators.required, Validators.maxLength(50)]],
      cliapemat: [c?.cliapemat ?? resto.join(' '), [Validators.required, Validators.maxLength(50)]],
      clicurp: [c?.clicurp ?? '', [Validators.required, Validators.pattern(PATRON_CURP)]],
      clirfc: [c?.clirfc ?? '', [Validators.pattern(PATRON_RFC)]]
    });
  }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && c.touched;
  }

  // CURP y RFC siempre en mayúsculas y sin espacios mientras se escriben.
  mayusculas(campo: 'clicurp' | 'clirfc', event: Event): void {
    const valor = String((event as CustomEvent<{ value?: string | null }>).detail?.value ?? '');
    const limpio = valor.toUpperCase().replace(/\s+/g, '');
    if (limpio !== valor) this.form.get(campo)?.setValue(limpio);
  }

  cerrar(): void {
    void this.modalController.dismiss({ registrado: false });
  }

  async guardar(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.enviando = true;
    this.mensaje = '';
    const v = this.form.value;
    try {
      const datos = {
        clinombre: v.clinombre.trim(),
        cliapepat: v.cliapepat.trim(),
        cliapemat: v.cliapemat.trim(),
        clicurp: v.clicurp.trim().toUpperCase(),
        clirfc: v.clirfc?.trim() ? v.clirfc.trim().toUpperCase() : null
      };
      if (this.esEdicion) await this.portal.editarDatos(datos);
      else await this.portal.completarRegistro(datos);
      await this.modalController.dismiss({ registrado: true });
    } catch (error) {
      this.mensaje = error instanceof Error && error.message
        ? error.message
        : 'No fue posible guardar. Revisa tu conexión e inténtalo de nuevo.';
    } finally {
      this.enviando = false;
    }
  }
}

// Abre el formulario con los datos de la cuenta; devuelve true si se completó el registro.
export async function abrirCompletarRegistro(
  modalController: ModalController,
  usuario: { email: string | null; first_name: string | null; last_name: string | null } | undefined,
  cliente: ClientePortal | null = null
): Promise<boolean> {
  const modal = await modalController.create({
    component: CompletarRegistroComponent,
    componentProps: { correo: cliente?.cliemail ?? usuario?.email ?? '', nombre: usuario?.first_name ?? '', apellidos: usuario?.last_name ?? '', cliente },
    breakpoints: [0, 1],
    initialBreakpoint: 1
  });
  await modal.present();
  const { data } = await modal.onDidDismiss();
  return data?.registrado === true;
}
