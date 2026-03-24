import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService, Post } from '../../services/api';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [],
  template: `
    <div class="page-header">
      <h1>API Data — Posts</h1>
      <p>Fetched from <strong>JSONPlaceholder</strong> using Angular HttpClient service.</p>
    </div>

    <div class="container">
      @if (loading) {
        <div class="status">⏳ Loading posts...</div>
      }
      @if (errorMessage) {
        <div class="error">❌ {{ errorMessage }}</div>
      }
      @if (!loading && !errorMessage) {
        <div class="grid">
          @for (post of posts; track post.id) {
            <div class="post-card">
              <span class="badge">#{{ post.id }}</span>
              <h3>{{ post.title }}</h3>
              <p>{{ post.body }}</p>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .page-header {
      background: linear-gradient(135deg, #3f51b5, #7986cb);
      color: white;
      padding: 36px 24px;
      text-align: center;
    }
    .page-header h1 { margin: 0 0 8px; font-size: 2rem; }
    .page-header p { margin: 0; font-size: 1rem; opacity: 0.9; }
    .container { max-width: 1100px; margin: 28px auto; padding: 0 20px; }
    .status { text-align: center; padding: 60px; color: #666; font-size: 1.1rem; }
    .error {
      background: #fdecea; color: #b71c1c;
      padding: 16px; border-radius: 8px; text-align: center;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }
    .post-card {
      background: white; border-radius: 10px;
      padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.08);
      position: relative;
    }
    .badge {
      position: absolute; top: 14px; right: 14px;
      background: #e8eaf6; color: #3f51b5;
      font-size: 0.72rem; font-weight: bold;
      padding: 2px 8px; border-radius: 12px;
    }
    .post-card h3 {
      margin: 0 0 10px; font-size: 0.97rem;
      color: #3f51b5; padding-right: 44px;
    }
    .post-card p { color: #666; font-size: 0.87rem; line-height: 1.55; margin: 0; }
  `]
})
export class ApiDataComponent implements OnInit {
  posts: Post[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.apiService.getPosts().subscribe({
      next: (data) => {
        this.posts = data.slice(0, 20);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
