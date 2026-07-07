import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../core/services/seo.service';
import { BUSINESS } from '../../../core/data/business.data';
import { SERVICES } from '../../../core/data/services.data';
import { TradeIconComponent } from '../../../shared/trade-icon/trade-icon.component';

@Component({
  selector: 'app-services-list',
  standalone: true,
  imports: [RouterLink, TradeIconComponent],
  templateUrl: './services-list.component.html',
  styleUrl: './services-list.component.scss',
})
export class ServicesListComponent implements OnInit {
  readonly services = SERVICES;
  readonly business = BUSINESS;

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.apply({
      path: '/services',
      title: 'Our Services | Dragonfly Contractors Gauteng',
      description:
        'Renovations, painting, plumbing, paving, fencing, waterproofing, roofing, carpentry and general repairs for residential, commercial and managed properties across Gauteng.',
    });
  }
}
