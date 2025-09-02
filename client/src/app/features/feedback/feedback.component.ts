import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextarea } from 'primeng/inputtextarea';
import { RatingModule } from 'primeng/rating';
import { SkeletonModule } from 'primeng/skeleton';
import { PaginatorModule } from 'primeng/paginator';

type Fb = { _id: string; rating: number; comment: string; authorName?: string; createdAt: string };

@Component({
  selector: 'bb-feedback',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule,
    ButtonModule, InputTextModule, InputTextarea, RatingModule, SkeletonModule, PaginatorModule
  ],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  // form
  form = this.fb.group({
    rating: [5, [Validators.required, Validators.min(1)]],
    comment: ['', [Validators.required, Validators.minLength(3)]],
    authorName: ['']
  });

  // data
  items = signal<Fb[]>([]);
  total = 0;
  page = signal(1);
  limit = signal(6);
  loading = signal(true);

  // UI controls
  ratings = [5, 4, 3, 2, 1];
  filterRating = signal<number | null>(null);
  sortMode = signal<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.listFeedback(this.page(), this.limit()).subscribe(r => {
      this.items.set(r.items as Fb[]);
      this.total = r.total;
      this.loading.set(false);
    });
  }

  // client-side filter & sort (current page)
  filteredSorted = computed(() => {
    const f = this.filterRating();
    let list = [...this.items()];
    if (f !== null) list = list.filter(x => x.rating === f);

    switch (this.sortMode()) {
      case 'oldest':
        list.sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
        break;
      case 'highest':
        list.sort((a, b) => b.rating - a.rating || (+new Date(b.createdAt) - +new Date(a.createdAt)));
        break;
      case 'lowest':
        list.sort((a, b) => a.rating - b.rating || (+new Date(b.createdAt) - +new Date(a.createdAt)));
        break;
      default:
        list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    }
    return list;
  });

  // summary (current page for MVP)
  avg = computed(() => (this.items().length ? this.items().reduce((s, x) => s + x.rating, 0) / this.items().length : 0));

  // Distribution without TS-only casts
  dist = computed<Record<number, number>>(() => {
    const d: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const x of this.items()) d[x.rating] = (d[x.rating] || 0) + 1;
    return d;
  });
  maxCount = computed(() => Math.max(1, ...this.ratings.map(r => this.dist()[r])));

  submit() {
    if (this.form.invalid) return;
    this.api.createFeedback(this.form.value as any).subscribe(() => {
      this.form.reset({ rating: 5, comment: '', authorName: '' });
      this.page.set(1);
      this.load();
    });
  }

  // Paginator event has optional fields—defensively default
  onPageChange(e: any) {
    const nextPage = (e.page ?? 0) + 1;
    const nextRows = e.rows ?? this.limit();
    this.page.set(nextPage);
    this.limit.set(nextRows);
    this.load();
    document.getElementById('fb-list-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
