import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';

import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { ItemsStore } from './store/items.store';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatListModule,
    LoadingSpinnerComponent
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent implements OnInit {
  readonly itemsStore = inject(ItemsStore);
  private readonly authService = inject(AuthService);

  ngOnInit(): void {
    this.itemsStore.loadItems();
  }

  logout(): void {
    this.authService.logout();
  }

  retry(): void {
    this.itemsStore.clearError();
    this.itemsStore.loadItems();
  }
}
