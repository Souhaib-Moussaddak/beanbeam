import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';              // <-- add
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { BadgeModule } from 'primeng/badge';
import { SidebarModule } from 'primeng/sidebar';
import { CartService } from '../../services/cart.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,                                        // <-- add
    RouterLink, RouterLinkActive,
    ButtonModule, BadgeModule, SidebarModule
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  private cart = inject(CartService);
  theme = inject(ThemeService);

  count = computed(() => this.cart.state().items.reduce((s, i) => s + i.quantity, 0));
  mobileOpen = signal(false);

  links = [
    { path: '/', label: 'Home' },
    { path: '/menu', label: 'Menu' },
    { path: '/feedback', label: 'Feedback' },
    { path: '/contact', label: 'Contact' },
  ];
}
