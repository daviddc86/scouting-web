import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Player, ProfileStatus } from '../../core/models/player.model';

export const PlayersActions = createActionGroup({
  source: 'Players',
  events: {
    'Load': emptyProps(),
    'Load Success': props<{ players: Player[] }>(),
    'Load Failure': props<{ error: string }>(),
    'Set Search': props<{ search: string }>(),
    'Set Status Filter': props<{ status: ProfileStatus | null }>(),
  },
});
