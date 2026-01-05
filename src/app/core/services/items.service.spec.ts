import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ItemsService } from './items.service';
import { Item } from '../models/user.model';

describe('ItemsService', () => {
  let service: ItemsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ItemsService]
    });

    service = TestBed.inject(ItemsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getItems', () => {
    it('should fetch items successfully', () => {
      const mockItems: Item[] = [
        { id: 1, name: 'Item 1', description: 'Description 1' },
        { id: 2, name: 'Item 2', description: 'Description 2' }
      ];

      service.getItems().subscribe(items => {
        expect(items.length).toBe(2);
        expect(items).toEqual(mockItems);
      });

      const req = httpMock.expectOne('/api/items');
      expect(req.request.method).toBe('GET');
      req.flush(mockItems);
    });

    it('should handle empty response', () => {
      service.getItems().subscribe(items => {
        expect(items.length).toBe(0);
      });

      const req = httpMock.expectOne('/api/items');
      req.flush([]);
    });
  });
});
