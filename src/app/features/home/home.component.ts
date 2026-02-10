// src/app/features/home/home.component.ts
// VERSION 1 (Section 103) - Placeholder component

import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <div class="home-container">
      <h1>Welcome to Vroom</h1>
      <p>Your automobile discovery platform.</p>
      <p>Use the navigation above to explore vehicles.</p>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 600px;
      margin: 2rem auto;
      text-align: center;
    }

    h1 {
      color: #1976d2;
      margin-bottom: 1rem;
    }

    p {
      color: #666;
      margin-bottom: 0.5rem;
    }
  `]
})
export class HomeComponent {}
