import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

import { AuthService } from './auth.service';
import { LoginResponse } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let cookieServiceSpy: jasmine.SpyObj<CookieService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    cookieServiceSpy = jasmine.createSpyObj('CookieService', ['set', 'get', 'delete', 'check']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: CookieService, useValue: cookieServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should login successfully and store cookies', () => {
      const mockResponse: LoginResponse = {
        token: 'mock-token',
        user: { email: 'test@example.com' }
      };

      service.login({ email: 'test@example.com', password: 'password123' }).subscribe(response => {
        expect(response).toEqual(mockResponse);
        expect(cookieServiceSpy.set).toHaveBeenCalledTimes(2);
        expect(service.currentUser()).toEqual({ email: 'test@example.com' });
      });

      const req = httpMock.expectOne('/api/login');
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
    });
  });

  describe('logout', () => {
    it('should clear cookies and navigate to login', () => {
      service.logout();

      expect(cookieServiceSpy.delete).toHaveBeenCalledWith('auth_token', '/');
      expect(cookieServiceSpy.delete).toHaveBeenCalledWith('user_email', '/');
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
      expect(service.currentUser()).toBeNull();
    });
  });

  describe('isAuthenticated', () => {
    it('should return true when token exists', () => {
      cookieServiceSpy.check.and.returnValue(true);
      expect(service.isAuthenticated()).toBeTrue();
    });

    it('should return false when token does not exist', () => {
      cookieServiceSpy.check.and.returnValue(false);
      expect(service.isAuthenticated()).toBeFalse();
    });
  });

  describe('getToken', () => {
    it('should return token when it exists', () => {
      cookieServiceSpy.get.and.returnValue('mock-token');
      expect(service.getToken()).toBe('mock-token');
    });

    it('should return null when token does not exist', () => {
      cookieServiceSpy.get.and.returnValue('');
      expect(service.getToken()).toBeNull();
    });
  });
});
