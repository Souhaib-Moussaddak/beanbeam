import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextarea } from 'primeng/inputtextarea';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'bb-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, InputTextarea, ButtonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private toast = inject(MessageService);

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(3)]]
  });

  get f() { return this.form.controls; }

  send() {
    if (this.form.invalid) return;
    this.api.sendMessage(this.form.value as any).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Message sent', life: 2200 }); this.form.reset(); },
      error: () => this.toast.add({ severity: 'error', summary: 'Could not send', life: 2200 })
    });
  }
}
