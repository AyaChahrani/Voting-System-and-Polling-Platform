import { FormsModule } from '@angular/forms';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthentificationService } from '../../services/authentification.service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { SondageService } from '../../services/sondage.service';
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: [
    './dashboard.component.css',
    "./assets_user/vendor/bootstrap/css/bootstrap.min.css",
    "./assets_user/css/templatemo-chain-app-dev.css",
    "./assets_user/css/animated.css",
    "./assets_user/css/owl.css"
  ],
  encapsulation: ViewEncapsulation.None
})
export class DashboardComponent implements OnInit {
   sondages: any[] = [];
  currentSondage: any = null;
  selectedOption: any = null;
  isLoading: boolean = true;
  errorMessage: string | null = null;
  user: any;

  constructor(
    private sondageService: SondageService,
    private authentificationService: AuthentificationService,
    private router: Router // Injecter Router
  ) {}

  ngOnInit(): void {
    this.user = this.authentificationService.getUserData();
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
  }

  // Méthode pour rediriger vers la page de login
  redirectToLogin(): void {
    this.router.navigate(['/login']);
  }

  viewSondage(sondage: any): void {
    this.currentSondage = sondage;
    this.selectedOption = null;
  }

  submitVote(): void {
    if (this.selectedOption && this.currentSondage) {
      const vote = {
        id_option: this.selectedOption.id_option,
        id_user: this.user.id_user,
        id_sondage: this.currentSondage.id_sondage,
      };

      this.sondageService.recordVote(vote).subscribe({
        next: (response) => {
          console.log("Vote recorded successfully:", response);
          alert("Votre vote a été enregistré!");
          this.currentSondage = null;
        },
        error: (err) => {
          console.error("Error recording vote:", err);
          const errorMessage = err?.error?.message || "Erreur lors de l'enregistrement du vote.";
          alert(errorMessage);
        },
      });
    }
  }
  


}
