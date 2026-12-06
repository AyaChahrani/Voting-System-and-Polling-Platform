import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthentificationService } from '../../services/authentification.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SondageService } from '../../services/sondage.service';
import { NavbaruserComponent } from "../../components/navbaruser/navbaruser.component";

@Component({
  selector: 'app-dashbord-user',
  imports: [RouterModule, CommonModule, FormsModule, NavbaruserComponent],
  templateUrl: './dashbord-user.component.html',
  styleUrls:[ './dashbord-user.component.css', "./assets_user/vendor/bootstrap/css/bootstrap.min.css",
    "./assets_user/css/templatemo-chain-app-dev.css",
    "./assets_user/css/animated.css",
    "./assets_user/css/owl.css"
  ],
  encapsulation: ViewEncapsulation.None

})

export class DashbordUserComponent implements OnInit {
  firstname: string = '';
  lastname: string = '';
  sondages: any[] = [];
  currentSondage: any = null;
  selectedOption: any = null;
  isLoading: boolean = true;
  errorMessage: string | null = null;
  user: any;
  constructor(private authService: AuthentificationService , private sondageService: SondageService,
     ) {}

  ngOnInit(): void {
    this.user = this.authService.getUserData();
    console.log("User object fetched from AuthentificationService:", this.user);

    this.sondageService.getAllSondages().subscribe({
      next: (data) => {
        // Trier les sondages par date de création (du plus récent au plus ancien)
        const sortedSondages = data.sort((a, b) => new Date(b.dateCreation).getTime() - new Date(a.dateCreation).getTime());
        
        // Prendre les 4 premiers sondages
        this.sondages = sortedSondages.slice(0, 4);
        
        this.isLoading = false;
        console.log("Last 4 sondages:", this.sondages);
      },
      error: (err) => {
        console.error('Failed to load sondages:', err);
        this.errorMessage = 'Impossible de charger les sondages. Veuillez réessayer plus tard.';
        this.isLoading = false;
      }
    });
    const userData = this.authService.getUserData();

    if (userData) {
      this.firstname = userData.firstname;
      this.lastname = userData.lastname;
      console.log('User Data:', this.firstname, this.lastname);
    } else {
      // console.error('No user data found. Redirecting to login...');
      // Optionally, redirect to login if no user data is found
    }
  }


  
}