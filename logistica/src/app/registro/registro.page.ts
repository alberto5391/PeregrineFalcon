import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from '../services/auth';

// La confirmación debe coincidir con la contraseña.
function contrasenasIguales(grupo: AbstractControl): ValidationErrors | null {
  const password = grupo.get('password')?.value;
  const confirmar = grupo.get('confirmar')?.value;
  return password && confirmar && password !== confirmar ? { distintas: true } : null;
}

@Component({ selector: 'app-registro', templateUrl: './registro.page.html', styleUrls: ['./registro.page.scss'], standalone: false })
export class RegistroPage {
  form: FormGroup;
  enviando = false;
  mensaje = '';
  creada = false;
  correoCreado = '';

  constructor(fb: FormBuilder, private auth: AuthService) {
    this.form = fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(100)]],
      apepat: ['', [Validators.required, Validators.maxLength(50)]],
      apemat: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmar: ['', Validators.required]
    }, { validators: contrasenasIguales });
  }

  invalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && control.touched;
  }

  get confirmacionInvalida(): boolean {
    const control = this.form.get('confirmar');
    return !!control && control.touched && (control.invalid || this.form.hasError('distintas'));
  }

  async registrar(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.enviando = true;
    this.mensaje = '';
    const { nombre, apepat, apemat, email, password } = this.form.value;
    try {
      await this.auth.registrar(email.trim(), password, nombre.trim(), `${apepat.trim()} ${apemat.trim()}`);
      this.correoCreado = email.trim();
      this.creada = true;
      this.form.reset();
    } catch {
      this.mensaje = 'No fue posible crear la cuenta. Es posible que ese correo ya esté registrado.';
    } finally {
      this.enviando = false;
    }
  }
}
