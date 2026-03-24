import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-brand">📘 ITE-5425 App</div>
      <ul class="nav-links">
        <li>
          <a routerLink="/" routerLinkActive="active"
            [routerLinkActiveOptions]="{exact: true}">Home</a>
        </li>
        <li>
          <a routerLink="/api-data" routerLinkActive="active">API Data</a>
        </li>
        <li>
          <a routerLink="/feedback" routerLinkActive="active">Feedback</a>
        </li>
      </ul>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #3f51b5;
      padding: 0 32px;
      height: 60px;
    }
    .nav-brand {
      color: white;
      font-size: 1.2rem;
      font-weight: bold;
    }
    .nav-links {
      list-style: none;
      display: flex;
      gap: 28px;
      margin: 0;
      padding: 0;
    }
    .nav-links a {
      color: #c5cae9;
      text-decoration: none;
      font-size: 0.97rem;
      padding-bottom: 4px;
    }
    .nav-links a.active,
    .nav-links a:hover {
      color: white;
      border-bottom: 2px solid white;
    }
  `]
})
export class NavbarComponent {}
