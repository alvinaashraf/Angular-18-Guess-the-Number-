import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guess-the-number',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
  ],
  templateUrl: './guess-the-number.component.html',
  styleUrl: './guess-the-number.component.css'
})
export class GuessTheNumberComponent {
  secretNumber = this.generateRandomNumber()
  attemptsLeft = 10
  guessedNumber?: number;
  feedbackMessage = ''
  gameOver = false


  private static readonly max_number = 100
  private static readonly max_attempts = 10



  private generateRandomNumber() {

    return Math.floor(Math.random() * GuessTheNumberComponent.max_number) + 1



  }


  public is_valid_guess(guess?: number) {

    return (guess != undefined &&
      guess >= 1 &&
      guess <= GuessTheNumberComponent.max_number)

  }




  submit() {
    if (!this.is_valid_guess(this.guessedNumber)) {
      this.feedbackMessage = `Enter number between 1 and  ${GuessTheNumberComponent.max_number}`
      return;
    }
    this.attemptsLeft--;
    this.evaluateGuess()

  }


  evaluateGuess() {

    if (this.guessedNumber === this.secretNumber) {
      this.endGame(true)
    }
    else if (this.attemptsLeft === 0) {
      this.endGame(false)
    }
    else {
      this.feedbackMessage = this.guessedNumber! > this.secretNumber ? 'Too High ' : "Too Low "
    }


  }


  private endGame(isWin: boolean) {

    this.gameOver = true
    this.feedbackMessage = isWin ? "You Wom" : "You Lost "
  }


  resetGame() {
    this.secretNumber = this.generateRandomNumber()
    this.attemptsLeft = GuessTheNumberComponent.max_number
    this.guessedNumber = undefined
    this.feedbackMessage = ''
    this.gameOver = false
  }
}
