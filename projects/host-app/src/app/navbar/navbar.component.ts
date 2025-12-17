import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="navbar">
      <a routerLink="/">Home</a>
      <a routerLink="/tracking">Tracking</a>
      <a routerLink="/orders">Orders</a>
      <a routerLink="/delivery">Delivery</a>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      gap: 20px;
      padding: 16px;
      background: #1e293b;
    }
    a {
      color: #fff;
      text-decoration: none;
      font-weight: 500;
    }
    a:hover {
      text-decoration: underline;
    }
  `]
})
export class NavbarComponent {}
