import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { PlayersApiService } from '../../core/api/players-api.service';
import { PlayersActions } from './players.actions';

@Injectable()
export class PlayersEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(PlayersApiService);

  readonly load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PlayersActions.load),
      switchMap(() =>
        this.api.list().pipe(
          map((players) => PlayersActions.loadSuccess({ players })),
          catchError((error: Error) => of(PlayersActions.loadFailure({ error: error.message }))),
        ),
      ),
    ),
  );
}
