import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  // Existing
  appTitle: string = 'Welcome to Angular 20';
  userImageUrl: string = 'assets/images/user-avatar.png';
  isHighlighted: boolean = true;
  currentDate: Date = new Date();

  userName: string = 'John Doe';
  userEmail: string = 'john.doe@example.com';
  userRole: string = 'Developer';
  userBio: string = 'Passionate Angular developer with 5+ years of experience.';


  isButtonDisabled: boolean = true;

  onButtonClick() {
    this.isButtonDisabled = false;
  }

  imageSource: string = 'https://via.placeholder.com/150';
  imageAlt: string = 'Sample Image';
  imageWidth: number = 150;

  linkUrl: string = 'https://www.ub.edu.ph';

  inputPlaceholder: string = 'Enter your name here';

}