import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { BUSINESS } from '../../core/data/business.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  readonly business = BUSINESS;

  readonly timeline = [
    {
      year: '2010',
      title: 'Founded in KwaZulu-Natal',
      description:
        'Dragonfly Contractors started out supporting apartments and flats in KwaZulu-Natal, delivering dependable maintenance, repairs and site improvement work in live residential environments.',
    },
    {
      year: 'Growth',
      title: 'Expansion Into Managed Properties',
      description:
        'Over the years, the business expanded its experience across managed properties and worked with property-related partners, including Wakefields.',
    },
    {
      year: 'Today',
      title: 'Based In Johannesburg, Working Across Gauteng',
      description:
        'Today, we\'re based in Johannesburg and support managed residential and commercial sites across Gauteng, including work with property partners and portfolios such as Kyalami Hills Lifestyle Complex and Kyalami Hills Business Park.',
    },
  ];

  readonly values = [
    {
      title: 'Quality Workmanship',
      description: 'We build our reputation one job at a time — work that holds up, not just looks right on handover day.',
    },
    {
      title: 'Practical Solutions',
      description: 'We recommend what actually solves the problem, suited to the property, the budget and the timeline.',
    },
    {
      title: 'Responsive Service',
      description: 'Occupied properties can\'t wait weeks for a call-back. We respond quickly and keep people informed.',
    },
    {
      title: 'Professional Conduct',
      description: 'Our teams work respectfully and safely on every site, whether it\'s a family home or a business park.',
    },
  ];

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.apply({
      path: '/about',
      title: 'About Dragonfly Contractors | Multi-Trade Contractor Since 2010',
      description:
        'Dragonfly Contractors has provided reliable multi-trade maintenance and renovation services since 2010 — from KwaZulu-Natal apartments to managed properties across Gauteng.',
    });
  }
}
