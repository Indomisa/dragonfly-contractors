import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { BUSINESS, CLIENT_PARTNERS } from '../../core/data/business.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnInit {
  readonly business = BUSINESS;
  readonly clients = CLIENT_PARTNERS;

  readonly propertyTypes = [
    'Managed residential complexes and lifestyle estates',
    'Body corporate and sectional title common areas',
    'Business parks and commercial units',
    'Standalone residential homes',
    'Apartments and flats',
  ];

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.apply({
      path: '/projects',
      title: 'Projects & Clients | Dragonfly Contractors Gauteng',
      description:
        'Dragonfly Contractors supports managed residential and commercial properties across Gauteng, including work with property partners such as Wakefields and Kyalami Hills.',
    });
  }
}
