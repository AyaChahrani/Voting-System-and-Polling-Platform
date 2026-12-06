import { Component, OnInit } from '@angular/core';
import { TopbaradminComponent } from '../../components/topbaradmin/topbaradmin.component';
import { SidebaradminComponent } from '../../components/sidebaradmin/sidebaradmin.component';
import { SondageService } from '../../services/sondage.service';
import { AuthentificationService } from '../../services/authentification.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listsondage-user',
  imports: [TopbaradminComponent ,SidebaradminComponent,CommonModule,FormsModule],
  templateUrl: './listsondage-user.component.html',
  styleUrl: './listsondage-user.component.css'
})

  export class ListsondageUserComponent implements OnInit {
    sondages: any[] = [];
    currentSondage: any = null;
    selectedOption: any = null;
    isLoading: boolean = true;
    errorMessage: string | null = null;
    user: any;

    constructor(
      private sondageService: SondageService,
      private authentificationService: AuthentificationService
    ) {}

    ngOnInit(): void {
      this.user = this.authentificationService.getUserData();
      console.log("User object fetched from AuthentificationService:", this.user);

      this.sondageService.getAllSondagesAccepted().subscribe({
        next: (data) => {
          this.sondages = data;
          this.isLoading = false;
          console.log("Fetched sondages:", data);
        },
        error: (err) => {
          console.error("Failed to load sondages:", err);
          this.errorMessage = 'Impossible de charger les sondages. Veuillez réessayer plus tard.';
          this.isLoading = false;
        },
      });
    }

    viewSondage(sondage: any): void {
      this.currentSondage = sondage;
      this.selectedOption = null;
      //console.log('isvote?:',sondage);
    }


    confirmVote(): void {
      this.sondageService.confirmed(this.currentSondage.id_sondage).subscribe({
        next: (response) => {
          console.log('Confirmed successfully:', response);
          alert('Confirmed successfully !');
          this.currentSondage.isAccepted = true;
          this.currentSondage = null;
          window.location.reload();
        },
        error: (err) => {
          console.error('Error confirming vote:', err);
         const errorMessage = err?.error?.message || "Erreur lors de la confirmation.";
         alert(errorMessage);
        },
      });
    }

    }


