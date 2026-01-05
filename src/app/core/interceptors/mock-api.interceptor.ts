import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of } from 'rxjs';

import { Item, LoginResponse } from '../models/user.model';

const MOCK_ITEMS: Item[] = [
  { id: 1, name: 'Item 1', description: 'Description for item 1' },
  { id: 2, name: 'Item 2', description: 'Description for item 2' },
  { id: 3, name: 'Item 3', description: 'Description for item 3' },
  { id: 4, name: 'Item 4', description: 'Description for item 4' },
  { id: 5, name: 'Item 5', description: 'Description for item 5' },
  { id: 6, name: 'Item 6', description: 'Description for item 6' },
  { id: 7, name: 'Item 7', description: 'Description for item 7' },
  { id: 8, name: 'Item 8', description: 'Description for item 8' },
  { id: 9, name: 'Item 9', description: 'Description for item 9' },
  { id: 10, name: 'Item 10', description: 'Description for item 10' }
];

const VALID_CREDENTIALS = {
  email: 'test@example.com',
  password: 'password123'
};

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  // Mock Login API
  if (req.url === '/api/login' && req.method === 'POST') {
    const body = req.body as { email: string; password: string };

    if (body.email === VALID_CREDENTIALS.email && body.password === VALID_CREDENTIALS.password) {
      const response: LoginResponse = {
        token: 'mock-jwt-token-' + Date.now(),
        user: { email: body.email }
      };
      return of(new HttpResponse({ status: 200, body: response })).pipe(delay(800));
    } else {
      return of(new HttpResponse({
        status: 401,
        statusText: 'Unauthorized',
        body: { message: 'Invalid email or password' }
      })).pipe(delay(500));
    }
  }

  // Mock Items API
  if (req.url === '/api/items' && req.method === 'GET') {
    return of(new HttpResponse({ status: 200, body: MOCK_ITEMS })).pipe(delay(1000));
  }

  return next(req);
};
