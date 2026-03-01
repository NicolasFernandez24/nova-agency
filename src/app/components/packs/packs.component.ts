import { Component } from '@angular/core';

@Component({
  selector: 'app-packs',
  standalone: true,
  imports: [],
  templateUrl: './packs.component.html',
  styleUrl: './packs.component.css'
})
export class PacksComponent {
contactPlan(plan: string) {
  const phone = '5492615611131'; 
  const message = `Hola Nova, quiero contratar el ${plan}. ¿Podemos hablar?`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}
}
