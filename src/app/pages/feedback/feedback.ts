import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="page-header">
      <h1>Feedback Form</h1>
      <p>We'd love to hear from you. All fields are required.</p>
    </div>

    <div class="form-container">
      <div class="form-card">

        @if (submitted) {
          <div class="success-msg">
            ✅ Thank you, <strong>{{ submittedName }}</strong>! Your feedback has been received.
            <br><br>
            <button class="btn-reset" (click)="submitted = false">Submit Another</button>
          </div>
        }

        @if (!submitted) {
          <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()">

            <div class="form-group">
              <label>Full Name <span class="req">*</span></label>
              <input type="text" formControlName="name" placeholder="e.g. John Smith"
                [class.invalid]="f['name'].invalid && f['name'].touched" />
              @if (f['name'].invalid && f['name'].touched) {
                <div class="err">
                  @if (f['name'].errors?.['required']) { <span>Name is required.</span> }
                  @if (f['name'].errors?.['minlength']) { <span>Name must be at least 2 characters.</span> }
                </div>
              }
            </div>

            <div class="form-group">
              <label>Email Address <span class="req">*</span></label>
              <input type="email" formControlName="email" placeholder="e.g. john@example.com"
                [class.invalid]="f['email'].invalid && f['email'].touched" />
              @if (f['email'].invalid && f['email'].touched) {
                <div class="err">
                  @if (f['email'].errors?.['required']) { <span>Email is required.</span> }
                  @if (f['email'].errors?.['email']) { <span>Enter a valid email address.</span> }
                </div>
              }
            </div>

            <div class="form-group">
              <label>Subject <span class="req">*</span></label>
              <select formControlName="subject"
                [class.invalid]="f['subject'].invalid && f['subject'].touched">
                <option value="">-- Select a subject --</option>
                <option value="general">General Inquiry</option>
                <option value="bug">Bug Report</option>
                <option value="feature">Feature Request</option>
                <option value="other">Other</option>
              </select>
              @if (f['subject'].invalid && f['subject'].touched) {
                <div class="err">Please select a subject.</div>
              }
            </div>

            <div class="form-group">
              <label>Message <span class="req">*</span></label>
              <textarea formControlName="message" rows="5"
                placeholder="Write your feedback here..."
                [class.invalid]="f['message'].invalid && f['message'].touched"></textarea>
              @if (f['message'].invalid && f['message'].touched) {
                <div class="err">
                  @if (f['message'].errors?.['required']) { <span>Message is required.</span> }
                  @if (f['message'].errors?.['minlength']) { <span>Message must be at least 10 characters.</span> }
                </div>
              }
            </div>

            <button type="submit" class="submit-btn" [disabled]="feedbackForm.invalid">
              Submit Feedback
            </button>

          </form>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      background: linear-gradient(135deg, #00897b, #4db6ac);
      color: white;
      padding: 36px 24px;
      text-align: center;
    }
    .page-header h1 { margin: 0 0 8px; font-size: 2rem; }
    .page-header p { margin: 0; opacity: 0.9; }
    .form-container { max-width: 580px; margin: 36px auto; padding: 0 16px; }
    .form-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      padding: 36px 32px;
    }
    .form-group { margin-bottom: 22px; }
    label { display: block; font-weight: 600; margin-bottom: 6px; color: #333; font-size: 0.95rem; }
    .req { color: #e53935; }
    input, select, textarea {
      width: 100%;
      padding: 10px 14px;
      border: 1.5px solid #ccc;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.2s;
      box-sizing: border-box;
      font-family: inherit;
    }
    input:focus, select:focus, textarea:focus { outline: none; border-color: #3f51b5; }
    .invalid { border-color: #e53935 !important; }
    .err { color: #e53935; font-size: 0.82rem; margin-top: 4px; }
    .submit-btn {
      width: 100%;
      padding: 13px;
      background: #3f51b5;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
    }
    .submit-btn:hover:not(:disabled) { background: #303f9f; }
    .submit-btn:disabled { background: #9fa8da; cursor: not-allowed; }
    .success-msg {
      background: #e8f5e9;
      color: #2e7d32;
      border: 1px solid #a5d6a7;
      border-radius: 8px;
      padding: 24px;
      text-align: center;
    }
    .btn-reset {
      margin-top: 12px;
      padding: 8px 20px;
      background: #3f51b5;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }
    .btn-reset:hover { background: #303f9f; }
  `]
})
export class FeedbackComponent implements OnInit {
  feedbackForm!: FormGroup;
  submitted = false;
  submittedName = '';

  ngOnInit(): void {
    this.feedbackForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      subject: new FormControl('', [Validators.required]),
      message: new FormControl('', [Validators.required, Validators.minLength(10)])
    });
  }

  get f() { return this.feedbackForm.controls; }

  onSubmit(): void {
    if (this.feedbackForm.valid) {
      this.submittedName = this.feedbackForm.value.name;
      this.submitted = true;
      this.feedbackForm.reset();
    }
  }
}
