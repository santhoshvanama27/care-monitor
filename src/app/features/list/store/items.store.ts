import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap, catchError, of } from 'rxjs';

import { Item } from '../../../core/models/user.model';
import { ItemsService } from '../../../core/services/items.service';

interface ItemsState {
  items: Item[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ItemsState = {
  items: [],
  isLoading: false,
  error: null
};

export const ItemsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ items, isLoading, error }) => ({
    itemsCount: computed(() => items().length),
    hasError: computed(() => error() !== null),
    isEmpty: computed(() => !isLoading() && items().length === 0 && !error())
  })),
  withMethods((store, itemsService = inject(ItemsService)) => ({
    loadItems: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap(() =>
          itemsService.getItems().pipe(
            tap((items: Item[]) => patchState(store, { items, isLoading: false })),
            catchError((error: Error) => {
              patchState(store, {
                error: error.message || 'Failed to load items',
                isLoading: false
              });
              return of(null);
            })
          )
        )
      )
    ),
    clearError: () => patchState(store, { error: null }),
    reset: () => patchState(store, initialState)
  }))
);
