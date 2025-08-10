import { Component } from '@angular/core';
import { GuessTheNumberComponent } from './guess-the-number/guess-the-number.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GuessTheNumberComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'guessThenumber';
}
