import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h2>Tracking Module</h2>
    <p>Track shipments in real time.</p>
  `
})
export class AppComponent {
  title = 'tracking-app';
}
