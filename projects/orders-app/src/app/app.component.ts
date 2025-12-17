import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  standalone: true,
  template: `
    <h2>Orders Module</h2>
    <p>Manage your ordering system here.</p>
  `
})
export class AppComponent {
  title = 'orders-app';
}
