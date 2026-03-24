import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="hero">
      <h1>Welcome to My Angular App</h1>
      <p>
        This application was built for ITE-5425 to demonstrate Angular routing,
        API consumption using HttpClient, and reactive forms with validation.
      </p>
      <div class="card-grid">
        <div class="card">
          <h3>🌐 API Data</h3>
          <p>Browse posts fetched live from a public REST API using Angular's HttpClient service.</p>
          <a routerLink="/api-data" class="btn">View Posts →</a>
        </div>
        <div class="card">
          <h3>📝 Feedback Form</h3>
          <p>Submit your feedback using a reactive form with full input validation.</p>
          <a routerLink="/feedback" class="btn">Give Feedback →</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero {
      max-width: 860px;
      margin: 60px auto;
      text-align: center;
      padding: 0 20px;
    }
    h1 {
      font-size: 2.2rem;
      color: #3f51b5;
      margin-bottom: 16px;
    }
    p {
      color: #555;
      font-size: 1.05rem;
      margin-bottom: 40px;
      line-height: 1.7;
    }
    .card-grid {
      display: flex;
      gap: 24px;
      justify-content: center;
      flex-wrap: wrap;
    }
    .card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      padding: 30px 24px;
      width: 260px;
      text-align: left;
      transition: transform 0.2s;
    }
    .card:hover { transform: translateY(-4px); }
    .card h3 { margin: 0 0 12px; color: #3f51b5; font-size: 1.1rem; }
    .card p { font-size: 0.9rem; color: #666; margin: 0 0 16px; }
    .btn {
      display: inline-block;
      padding: 9px 18px;
      background: #3f51b5;
      color: white;
      border-radius: 6px;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
    }
    .btn:hover { background: #303f9f; }
  `]
})
export class HomeComponent {}
