import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../../core/services/seo.service';
import { BUSINESS } from '../../../core/data/business.data';
import { ServiceInfo, SERVICES, getServiceBySlug } from '../../../core/data/services.data';
import { TradeIconComponent } from '../../../shared/trade-icon/trade-icon.component';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink, TradeIconComponent],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss',
})
export class ServiceDetailComponent implements OnInit {
  service!: ServiceInfo;
  readonly business = BUSINESS;
  readonly otherServices = () => SERVICES.filter((s) => s.slug !== this.service.slug).slice(0, 4);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly seo: SeoService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const found = slug ? getServiceBySlug(slug) : undefined;
      if (!found) {
        return;
      }
      this.service = found;
      this.seo.apply({
        path: `/services/${found.slug}`,
        title: found.metaTitle,
        description: found.metaDescription,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: found.name,
          provider: {
            '@type': 'LocalBusiness',
            name: BUSINESS.name,
            telephone: BUSINESS.phoneHref.replace('tel:', ''),
            address: {
              '@type': 'PostalAddress',
              addressLocality: BUSINESS.addressLocality,
              addressRegion: BUSINESS.addressRegion,
              addressCountry: BUSINESS.addressCountry,
            },
          },
          areaServed: BUSINESS.serviceArea,
          description: found.metaDescription,
        },
      });
    });
  }
}
