import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

import { LoginRequest, LoginResponse, User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly cookieService = inject(CookieService);

  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'user_email';

  currentUser = signal<User | null>(this.getUserFromCookie());

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/login', credentials).pipe(
      tap(response => {
        this.setAuthCookies(response.token, response.user.email);
        this.currentUser.set(response.user);
      })
    );
  }

  logout(): void {
    this.clearAuthCookies();
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.cookieService.check(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return this.cookieService.get(this.TOKEN_KEY) || null;
  }

  private setAuthCookies(token: string, email: string): void {
    const expiryDate = new Date();
    expiryDate.setHours(expiryDate.getHours() + 24);

    this.cookieService.set(this.TOKEN_KEY, token, expiryDate, '/', undefined, true, 'Strict');
    this.cookieService.set(this.USER_KEY, email, expiryDate, '/', undefined, true, 'Strict');
  }

  private clearAuthCookies(): void {
    this.cookieService.delete(this.TOKEN_KEY, '/');
    this.cookieService.delete(this.USER_KEY, '/');
  }

  private getUserFromCookie(): User | null {
    const email = this.cookieService.get(this.USER_KEY);
    return email ? { email } : null;
  }
}
