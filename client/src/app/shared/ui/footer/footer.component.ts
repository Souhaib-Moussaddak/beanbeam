import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ApiService } from '../../services/api.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, InputTextModule, ButtonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(MessageService);

  readonly year = new Date().getFullYear();
  categories = signal<{ _id: string; name: string; slug: string }[]>([]);

  subForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  ngOnInit() {
    this.api.categories().subscribe((c) => this.categories.set(c));
  }

  subscribe() {
    if (this.subForm.invalid) return;
    this.toast.add({ severity: 'success', summary: 'Subscribed', detail: 'You will receive our weekly specials.', life: 2400 });
    this.subForm.reset();
  }

  toTop(event: Event) {
    event.preventDefault();
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
