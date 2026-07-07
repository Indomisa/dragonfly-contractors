import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BUSINESS } from '../../core/data/business.data';
import { SERVICES } from '../../core/data/services.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly business = BUSINESS;
  readonly services = SERVICES;
  readonly year = new Date().getFullYear();
}
