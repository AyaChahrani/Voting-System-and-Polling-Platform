import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthentificationService } from '../../services/authentification.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-sidebaradmin',
  imports: [RouterModule],
  templateUrl: './sidebaradmin.component.html',
  styleUrl: './sidebaradmin.component.css'
})
export class SidebaradminComponent {
firstname: string = '';
  lastname: string = '';

  constructor(private authService: AuthentificationService,private router:Router) {}

  ngOnInit(): void {
    const userData = this.authService.getUserData();

    if (userData) {
      this.firstname = userData.firstname;
      this.lastname = userData.lastname;
      console.log('User Data:', this.firstname, this.lastname);
    } else {
      // console.error('No user data found. Redirecting to login...');

    }
  }
  logout(): void {

    sessionStorage.clear();

    this.router.navigate(['/']); 
  }
}