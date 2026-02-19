import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-grade-calculator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './grade-calculator.component.html',
  styleUrls: ['./grade-calculator.component.css']
})
export class GradeCalculatorComponent {
  studentName: string = "Your Name";
  score: number = 75;
  gradeColor: string = "#2E75B6";
  passing: boolean = true;
  colSpan: number = 2;
  isHighlighted: boolean = false;

  getLetterGrade(): string {
    if (this.score >= 90) return "A";
    else if (this.score >= 80) return "B";
    else if (this.score >= 70) return "C";
    else if (this.score >= 60) return "D";
    else return "F";
  }

  updateGradeColor(): void {
    if (this.score >= 90) this.gradeColor = "#28A745"; // Green
    else if (this.score >= 80) this.gradeColor = "#17A2B8"; // Cyan
    else if (this.score >= 70) this.gradeColor = "#2E75B6"; // Blue
    else if (this.score >= 60) this.gradeColor = "#FFC107"; // Yellow
    else this.gradeColor = "#DC3545"; // Red
    
    this.passing = this.score >= 60;
  }

  onScoreInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.score = parseInt(input.value, 10);
    this.updateGradeColor();
  }

  submitGrade(): void {
    alert(`Student: ${this.studentName}, Score: ${this.score}, Grade: ${this.getLetterGrade()}`);
  }
}
