import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-trade-icon',
  standalone: true,
  templateUrl: './trade-icon.component.html',
  styleUrl: './trade-icon.component.scss',
})
export class TradeIconComponent {
  @Input() icon = 'repairs';
}
