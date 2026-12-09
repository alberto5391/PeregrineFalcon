import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
import { AuthService } from '../services/auth';
@Component({ selector: 'app-login', templateUrl: './login.page.html', styleUrls: ['./login.page.scss'], standalone: false })
export class LoginPage {
  form: FormGroup;
  enviando = false;
  mensaje = '';
  constructor(fb: FormBuilder, private auth: AuthService, private router: Router, private menu: MenuController) {
    this.form = fb.group({ email: ['', [Validators.required, Validators.email]], password: ['', Validators.required] });
  }

  // Sin sesión no tiene sentido abrir el menú lateral.
  ionViewWillEnter(): void { void this.menu.enable(false, 'principal'); }
  ionViewWillLeave(): void { void this.menu.enable(true, 'principal'); }

  campoInvalido(nombre: string): boolean {
    const control = this.form.get(nombre);
    return !!control && control.invalid && control.touched;
  }

  async ingresar(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.enviando = true;
    this.mensaje = '';
    try {
      await this.auth.ingresar(this.form.value.email.trim(), this.form.value.password);
      // El administrador va a su panel; el cliente, a su portal de rastreo.
      const admin = await this.auth.esAdmin();
      const pedido = new URLSearchParams(location.search).get('returnUrl');
      const valido = pedido?.startsWith('/') && !pedido.startsWith('//') ? pedido : null;
      const destino = admin ? (valido ?? '/tabs/envios-list') : '/portal';
      await this.router.navigateByUrl(destino, { replaceUrl: true });
      this.form.reset();
    } catch (error: any) {
      this.mensaje = error?.response?.status === 401
        ? 'Correo o contraseña incorrectos.'
        : 'No fue posible conectar con el servidor. Inténtalo de nuevo.';
    }
    finally { this.enviando = false; }
  }
}
