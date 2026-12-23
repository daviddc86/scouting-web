import { Player } from '../../core/models/player.model';
import { PlayersActions } from './players.actions';
import { initialState, playersFeature, playersReducer } from './players.feature';

const player = (overrides: Partial<Player>): Player => ({
  id: 'p1',
  status: 'draft',
  currentClub: 'Rayo B',
  currentCategory: '3ª RFEF',
  positions: ['CF'],
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
});

describe('players reducer', () => {
  it('marca loading y limpia el error al cargar', () => {
    const state = playersReducer({ ...initialState, error: 'x' }, PlayersActions.load());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('guarda los jugadores al terminar la carga', () => {
    const players = [player({})];
    const state = playersReducer({ ...initialState, loading: true }, PlayersActions.loadSuccess({ players }));
    expect(state.players).toEqual(players);
    expect(state.loading).toBe(false);
  });

  it('guarda el mensaje cuando la carga falla', () => {
    const state = playersReducer(initialState, PlayersActions.loadFailure({ error: 'caído' }));
    expect(state.error).toBe('caído');
    expect(state.loading).toBe(false);
  });
});

describe('players selectors', () => {
  const players = [
    player({ id: '1', alias: 'El 9 del Rayo', status: 'basic_report', tags: ['velocidad'] }),
    player({ id: '2', knownName: 'Lucas', currentClub: 'Getafe C', status: 'authorized' }),
    player({ id: '3', alias: 'Central zurdo', currentClub: 'Alcorcón', status: 'basic_report' }),
  ];
  const root = (extra: Partial<typeof initialState>) => ({
    [playersFeature.name]: { ...initialState, players, ...extra },
  });

  it('filtra por texto sin distinguir mayúsculas', () => {
    const result = playersFeature.selectFilteredPlayers(root({ search: 'getafe' }));
    expect(result.map((p) => p.id)).toEqual(['2']);
  });

  it('busca también en las etiquetas', () => {
    const result = playersFeature.selectFilteredPlayers(root({ search: 'VELOCIDAD' }));
    expect(result.map((p) => p.id)).toEqual(['1']);
  });

  it('filtra por estado', () => {
    const result = playersFeature.selectFilteredPlayers(root({ statusFilter: 'basic_report' }));
    expect(result.map((p) => p.id)).toEqual(['1', '3']);
  });

  it('combina texto y estado', () => {
    const result = playersFeature.selectFilteredPlayers(
      root({ statusFilter: 'basic_report', search: 'zurdo' }),
    );
    expect(result.map((p) => p.id)).toEqual(['3']);
  });

  it('cuenta jugadores por estado', () => {
    expect(playersFeature.selectCountsByStatus(root({}))).toEqual({ basic_report: 2, authorized: 1 });
  });
});
