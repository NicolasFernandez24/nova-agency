import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
nombre = '';
email = '';
mensaje = '';

sendToWhatsapp() {
  const texto = `Hola, soy ${this.nombre}.
Email: ${this.email}.
Mensaje: ${this.mensaje}`;

  const url = `https://wa.me/5492615611131?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
}
}
