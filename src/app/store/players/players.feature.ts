import { createFeature, createReducer, createSelector, on } from '@ngrx/store';
import { Player, ProfileStatus } from '../../core/models/player.model';
import { PlayersActions } from './players.actions';

export interface PlayersState {
  players: Player[];
  loading: boolean;
  error: string | null;
  search: string;
  statusFilter: ProfileStatus | null;
}

export const initialState: PlayersState = {
  players: [],
  loading: false,
  error: null,
  search: '',
  statusFilter: null,
};

export const playersReducer = createReducer(
  initialState,
  on(PlayersActions.load, (state) => ({ ...state, loading: true, error: null })),
  on(PlayersActions.loadSuccess, (state, { players }) => ({ ...state, players, loading: false })),
  on(PlayersActions.loadFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(PlayersActions.setSearch, (state, { search }) => ({ ...state, search })),
  on(PlayersActions.setStatusFilter, (state, { status }) => ({ ...state, statusFilter: status })),
);

export const playersFeature = createFeature({
  name: 'players',
  reducer: playersReducer,
  extraSelectors: ({ selectPlayers, selectSearch, selectStatusFilter }) => ({
    selectFilteredPlayers: createSelector(
      selectPlayers,
      selectSearch,
      selectStatusFilter,
      (players, search, status) => {
        const term = search.trim().toLowerCase();
        return players.filter((p) => {
          const matchesStatus = status === null || p.status === status;
          const haystack = [p.alias, p.knownName, p.currentClub, p.currentCategory, ...(p.tags ?? [])]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          return matchesStatus && (term === '' || haystack.includes(term));
        });
      },
    ),
    selectCountsByStatus: createSelector(selectPlayers, (players) =>
      players.reduce<Partial<Record<ProfileStatus, number>>>((acc, p) => {
        acc[p.status] = (acc[p.status] ?? 0) + 1;
        return acc;
      }, {}),
    ),
  }),
});
