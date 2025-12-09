import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { NgIf, NgClass } from '@angular/common'; 

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgClass], 
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  mensajeError: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  registrar(): void {
    if (this.registerForm.invalid) {
      this.mensajeError = 'Por favor completa todos los campos correctamente.';
      this.registerForm.markAllAsTouched(); 
      return;
    }

    const { nombre, email, password } = this.registerForm.value;

    this.authService.register(nombre, email, password).subscribe({
      next: (res: any) => {
        this.authService.guardarSesion(res.token, res.usuario);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.mensajeError = err.error?.error || 'Error al registrar usuario.';
      }
    });
  }
}
