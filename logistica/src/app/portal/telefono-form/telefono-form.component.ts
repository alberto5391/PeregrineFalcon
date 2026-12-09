import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { PortalService, TelefonoPortal } from '../../services/portal';
import { TIPOS_TELEFONO } from '../../services/opciones-cliente';

// Agregar o editar un teléfono del cliente de la sesión.
@Component({
  selector: 'app-telefono-form',
  templateUrl: './telefono-form.component.html',
  styleUrls: ['../completar-registro/completar-registro.component.scss'],
  standalone: false
})
export class TelefonoFormComponent implements OnInit {
  @Input() telefono: TelefonoPortal | null = null;

  tipos = TIPOS_TELEFONO;
  form!: FormGroup;
  enviando = false;
  mensaje = '';

  constructor(private fb: FormBuilder, private portal: PortalService, private modalController: ModalController) {}

  get esEdicion(): boolean { return !!this.telefono; }

  ngOnInit(): void {
    this.form = this.fb.group({
      telefono: [this.telefono?.telefono ?? '', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      tipo_telefono: [this.telefono?.tipo_telefono ?? 'Móvil', Validators.required]
    });
  }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && c.touched;
  }

  // Solo dígitos, máximo 10.
  soloDigitos(event: Event): void {
    const valor = String((event as CustomEvent<{ value?: string | null }>).detail?.value ?? '');
    const limpio = valor.replace(/[^0-9]/g, '').slice(0, 10);
    if (limpio !== valor) this.form.get('telefono')?.setValue(limpio);
  }

  cerrar(): void { void this.modalController.dismiss({ guardado: false }); }

  async guardar(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.enviando = true;
    this.mensaje = '';
    try {
      const mensaje = await this.portal.guardarTelefono({ id: this.telefono?.idtelcli, ...this.form.value });
      await this.modalController.dismiss({ guardado: true, mensaje });
    } catch (error) {
      this.mensaje = error instanceof Error && error.message ? error.message : 'No fue posible guardar el teléfono.';
    } finally {
      this.enviando = false;
    }
  }
}
