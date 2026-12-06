import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ForgetPasswordService } from '../services/forgetpassword.service';

@Component({
  selector: 'app-reset-password',
  imports:[RouterModule,CommonModule,FormsModule],
  templateUrl: './resetpassword.component.html',
  styleUrls: ['./resetpassword.component.css']
})
export class ResetPasswordComponent implements OnInit {
  password: string = '';
  confirmPassword: string = '';
  token: string | null = null;
  isLoading: boolean = false;
  isSuccess: boolean = false;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private forgetPasswordService: ForgetPasswordService
  ) {}

  ngOnInit(): void {
    // Get the reset token from the URL
    this.token = this.route.snapshot.paramMap.get('token');
    //console.log(this.token);
    if (!this.token) {
      this.errorMessage = 'Invalid or missing reset token.';
    }
  }

  async onSubmit(): Promise<void> {
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    if (!this.token) {
      this.errorMessage = 'Invalid token.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      // Call the forget password service to reset the password
      await this.forgetPasswordService.resetPassword(this.token, this.password).toPromise();
      this.isSuccess = true;
    } catch (error: any) { // Type the error as `any` to access custom properties
      this.errorMessage = error.error?.message || 'An error occurred. Please try again.';
    } finally {
      this.isLoading = false;
    }
  }


}
