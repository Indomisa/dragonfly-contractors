import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { SeoService } from '../../core/services/seo.service';
import { BUSINESS } from '../../core/data/business.data';
import { SERVICES } from '../../core/data/services.data';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly seo = inject(SeoService);

  readonly business = BUSINESS;
  readonly services = SERVICES;
  readonly state = signal<SubmitState>('idle');

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    service: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    this.seo.apply({
      path: '/contact',
      title: 'Contact Us | Dragonfly Contractors Gauteng',
      description:
        'Get a free quote from Dragonfly Contractors. Call, WhatsApp or send your job details and we will respond promptly. Serving all of Gauteng.',
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.state.set('submitting');

    this.http
      .post(
        this.business.formspreeEndpoint,
        { ...this.form.getRawValue() },
        { headers: { Accept: 'application/json' } },
      )
      .subscribe({
        next: () => {
          this.state.set('success');
          this.form.reset();
        },
        error: () => this.state.set('error'),
      });
  }
}
