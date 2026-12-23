import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { ProfileStatus, STATUS_LABELS } from '../../core/models/player.model';
import { PlayersActions } from '../../store/players/players.actions';
import { playersFeature } from '../../store/players/players.feature';

@Component({
  selector: 'app-players-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="toolbar">
      <input
        type="search"
        placeholder="Buscar por alias, club, categoría o etiqueta"
        [value]="search()"
        (input)="onSearch($event)"
      />
      <select (change)="onStatus($event)" [value]="statusFilter() ?? ''">
        <option value="">Todos los estados</option>
        @for (status of statuses; track status) {
          <option [value]="status">{{ labels[status] }} ({{ counts()[status] ?? 0 }})</option>
        }
      </select>
    </section>

    @if (loading()) {
      <p>Cargando jugadores…</p>
    } @else if (error(); as message) {
      <p class="error" role="alert">
        {{ message }} <button type="button" (click)="reload()">Reintentar</button>
      </p>
    } @else {
      @for (player of players(); track player.id) {
        <article class="card">
          <h2>{{ player.alias ?? player.knownName ?? 'Sin nombre' }}</h2>
          <p>{{ player.currentClub }} · {{ player.currentCategory }}</p>
          <p>{{ player.positions.join(', ') }}</p>
          <span class="badge" [attr.data-status]="player.status">{{ labels[player.status] }}</span>
        </article>
      } @empty {
        <p>No hay jugadores que coincidan con el filtro.</p>
      }
    }
  `,
  styles: `
    .toolbar { display: flex; gap: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap; }
    .toolbar input { flex: 1; min-width: 16rem; }
    .card { border: 1px solid #d0d7de; border-radius: 8px; padding: 0.75rem 1rem; margin-bottom: 0.75rem; }
    .card h2 { margin: 0 0 0.25rem; font-size: 1.05rem; }
    .card p { margin: 0.15rem 0; color: #57606a; }
    .badge { display: inline-block; font-size: 0.8rem; padding: 0.1rem 0.5rem; border-radius: 999px; background: #eaeef2; }
    .badge[data-status='authorized'] { background: #dafbe1; }
    .badge[data-status='consent_pending'] { background: #fff8c5; }
    .error { color: #cf222e; }
  `,
})
export class PlayersListComponent implements OnInit {
  private readonly store = inject(Store);

  protected readonly players = this.store.selectSignal(playersFeature.selectFilteredPlayers);
  protected readonly loading = this.store.selectSignal(playersFeature.selectLoading);
  protected readonly error = this.store.selectSignal(playersFeature.selectError);
  protected readonly search = this.store.selectSignal(playersFeature.selectSearch);
  protected readonly statusFilter = this.store.selectSignal(playersFeature.selectStatusFilter);
  protected readonly counts = this.store.selectSignal(playersFeature.selectCountsByStatus);

  protected readonly labels = STATUS_LABELS;
  protected readonly statuses = Object.keys(STATUS_LABELS) as ProfileStatus[];

  ngOnInit(): void {
    this.reload();
  }

  protected reload(): void {
    this.store.dispatch(PlayersActions.load());
  }

  protected onSearch(event: Event): void {
    const search = (event.target as HTMLInputElement).value;
    this.store.dispatch(PlayersActions.setSearch({ search }));
  }

  protected onStatus(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.store.dispatch(PlayersActions.setStatusFilter({ status: (value || null) as ProfileStatus | null }));
  }
}
