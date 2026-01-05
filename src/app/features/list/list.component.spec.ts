import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { signal } from '@angular/core';

import { ListComponent } from './list.component';
import { AuthService } from '../../core/services/auth.service';
import { ItemsStore } from './store/items.store';

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let itemsStoreSpy: jasmine.SpyObj<InstanceType<typeof ItemsStore>>;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['logout']);
    itemsStoreSpy = jasmine.createSpyObj('ItemsStore', ['loadItems', 'clearError'], {
      items: signal([]),
      isLoading: signal(false),
      error: signal(null),
      hasError: signal(false),
      isEmpty: signal(true),
      itemsCount: signal(0)
    });

    await TestBed.configureTestingModule({
      imports: [
        ListComponent,
        NoopAnimationsModule,
        RouterTestingModule
      ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: ItemsStore, useValue: itemsStoreSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load items on init', () => {
    expect(itemsStoreSpy.loadItems).toHaveBeenCalled();
  });

  it('should call logout on authService', () => {
    component.logout();
    expect(authServiceSpy.logout).toHaveBeenCalled();
  });

  it('should retry loading items', () => {
    itemsStoreSpy.loadItems.calls.reset();

    component.retry();

    expect(itemsStoreSpy.clearError).toHaveBeenCalled();
    expect(itemsStoreSpy.loadItems).toHaveBeenCalled();
  });
});
