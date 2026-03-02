import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NaviComponent } from './comps/navi/navi.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule, NaviComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title: string = "Angular App";
  typedText: string = "";
  score: number = 95;
  getGrade(): string { return this.score >= 60 ? "PASS" : "FAIL"; }
  currentYear: number = new Date().getFullYear();
  isDisabled: boolean = true;
  imgSrc: string = "https://example.com/logo.png";
  inputMax: number = 100;
  count: number = 0;
  lastKey: string = "";
  studentName: string = "Shannia";
  span: number = 2;
  ariaDesc: string = "User score input";
  userId: string = "u-042";
  isActive: boolean = false;
  hasError: boolean = true;
  size: string = "medium";
  fontColor: string = "#1F3864";
  bgColor: string = "#EBF3FB";
  fontSize: number = 16;
  

  onClick(): void { this.count++; }
  onKey(event: KeyboardEvent): void { this.lastKey = event.key; }
  onInput(event: Event): void {
    this.typedText = (event.target as HTMLInputElement).value;
  }
  toggleActive(): void { this.isActive = !this.isActive; }
}


