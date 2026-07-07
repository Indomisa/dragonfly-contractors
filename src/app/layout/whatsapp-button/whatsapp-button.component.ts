import { Component } from '@angular/core';
import { BUSINESS } from '../../core/data/business.data';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.scss',
})
export class WhatsappButtonComponent {
  readonly business = BUSINESS;
}
