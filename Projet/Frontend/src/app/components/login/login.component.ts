import { Component, NgZone } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthentificationService } from '../../services/authentification.service';
import { NgModel } from '@angular/forms';
import { FormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  imports:[CommonModule,FormsModule,RouterModule ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  password: string = '';
  email: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthentificationService, private router: Router, private zone: NgZone) {}

  onLogin() {
    this.authService.login(this.email, this.password).subscribe(
      (response) => {
        this.zone.run(() => {
          console.log('Response in Login Component:', response);

          if (response.redirectUrl) {
            this.authService.setUserData(response.firstname, response.lastname, response.id_user); // Pass email
 // Redirection vers le tableau de bord admin
 this.router.navigate([response.redirectUrl]).then(() => {
  if (response.redirectUrl === 'dashbordadmin') {
    // Recharger la page pour actualiser le tableau de bord
    window.location.reload();
  }
 
  
});
          } else {
            console.log('No redirectUrl provided in the response');
          }
        });
      },
      (error) => {
        this.zone.run(() => {
          console.error('Error during login:', error);
          this.errorMessage = error.error.message;
        });
      }
    );
  }

}

