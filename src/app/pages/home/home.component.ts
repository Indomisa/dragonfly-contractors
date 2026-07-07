import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { BUSINESS, CLIENT_PARTNERS } from '../../core/data/business.data';
import { SERVICES } from '../../core/data/services.data';
import { TradeIconComponent } from '../../shared/trade-icon/trade-icon.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, TradeIconComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  readonly business = BUSINESS;
  readonly services = SERVICES;
  readonly clients = CLIENT_PARTNERS;

  readonly valueProps = [
    {
      title: 'Quality Workmanship',
      description: 'Every job finished to a standard that holds up to inspection, not just first glance.',
    },
    {
      title: 'Practical Solutions',
      description: 'Straightforward fixes and recommendations suited to the property and the budget.',
    },
    {
      title: 'Responsive Service',
      description: 'Fast turnaround on quotes, call-outs and urgent repairs across Gauteng.',
    },
    {
      title: 'Professional Conduct',
      description: 'Reliable, respectful teams on site — in occupied homes, complexes and offices.',
    },
  ];

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.apply({
      path: '/',
      title: 'Dragonfly Contractors | Renovations & Maintenance in Gauteng',
      description:
        'Dragonfly Contractors provides reliable contracting, maintenance, repair and renovation services for residential, commercial and managed properties across Gauteng since 2010.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: BUSINESS.name,
        url: BUSINESS.siteUrl,
        telephone: BUSINESS.phoneHref.replace('tel:', ''),
        email: BUSINESS.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: BUSINESS.addressLocality,
          addressRegion: BUSINESS.addressRegion,
          addressCountry: BUSINESS.addressCountry,
        },
        areaServed: BUSINESS.serviceArea,
        foundingDate: String(BUSINESS.foundedYear),
        priceRange: '$$',
      },
    });
  }
}
