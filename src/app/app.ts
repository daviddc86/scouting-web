import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <header><h1>ScoutFlow</h1></header>
    <main><router-outlet /></main>
  `,
  styles: `
    :host { display: block; max-width: 56rem; margin: 0 auto; padding: 1rem; font-family: system-ui, sans-serif; }
    h1 { margin-top: 0; }
  `,
})
export class App {}
