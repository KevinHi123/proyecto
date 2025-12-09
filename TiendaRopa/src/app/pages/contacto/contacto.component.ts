import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactoService } from '../../services/contacto.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports:[FormsModule, NgIf, ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent implements OnInit {
  contactForm!: FormGroup;

  constructor(private fb: FormBuilder, private contactoService: ContactoService) {}

  ngOnInit() {
    this.contactForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      celular: ['', Validators.required],
      mensaje: ['', Validators.required]
    });
  }

  enviarMensaje() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.contactoService.guardarMensaje(this.contactForm.value).subscribe({
      next: () => {
        alert('Mensaje enviado con éxito. ¡Gracias por contactarnos!');
        this.contactForm.reset();
      },
      error: (err) => {
        console.error('Error al enviar mensaje:', err);
        alert('Hubo un problema al enviar el mensaje, inténtalo más tarde.');
      }
    });
  }
}
