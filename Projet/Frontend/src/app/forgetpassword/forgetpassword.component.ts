import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ForgetPasswordService } from '../services/forgetpassword.service';

@Component({
  selector: 'app-forgetpassword',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './forgetpassword.component.html',
  styleUrls: ['./forgetpassword.component.css'], // Corrected styleUrl to styleUrls
})
export class ForgetpasswordComponent {
  email: string = '';
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private forgetPasswordService: ForgetPasswordService) {}

  onSubmit() {
    this.forgetPasswordService.sendResetPasswordEmail(this.email).subscribe(
      (response: any) => {
        this.successMessage = response.message || 'Password reset instructions sent!';
        this.errorMessage = '';
      },
      (error) => {
        this.errorMessage = error.error.message || 'An error occurred. Please try again.';
        this.successMessage = '';
      }
    );
  }
}
