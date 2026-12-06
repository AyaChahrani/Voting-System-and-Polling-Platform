import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthentificationService } from '../services/authentification.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';



@Component({
  selector: 'app-signup',
  imports:[CommonModule,FormsModule , RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  user = {
    firstName: '',
    lastName: '',
    birthday: '',
    phoneNumber: '',
    city: '',
    email: '',
    password: ''
  };
  message='';


  constructor(private authService: AuthentificationService,private router:Router) {}

  onSubmit() {
    this.authService.register(this.user).subscribe(
      response => {
        console.log('Registration successful:', response);
        this.router.navigate(['/verify']);
      },
      error => {
        console.error('Registration error:', error);
        this.message=error.error.message;
      }
    );
  }
}
