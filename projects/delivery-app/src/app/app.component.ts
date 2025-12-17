import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  standalone: true,
  template: `
    <h2>Delivery Module</h2>
    <p>Manage delivery of your orders in real time.</p>
  `
})
export class AppComponent {
  title = 'delivery-app';
}
