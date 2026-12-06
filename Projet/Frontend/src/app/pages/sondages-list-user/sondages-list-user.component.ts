import { AuthentificationService } from './../../services/authentification.service';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SondageService } from '../../services/sondage.service';
import { NgxPaginationModule } from 'ngx-pagination';
import { NavbaruserComponent } from "../../components/navbaruser/navbaruser.component";

@Component({
  selector: 'app-sondages-list-user',
  standalone: true,
  imports: [FormsModule, CommonModule, NavbaruserComponent],
  templateUrl: './sondages-list-user.component.html',
  styleUrls: ['./sondages-list-user.component.css']
})
export class SondagesListUserComponent implements OnInit {
  sondages: any[] = [];
  currentSondage: any = null;
  selectedOption: any = null;
  isLoading: boolean = true;
  errorMessage: string | null = null;
  user: any;
  filteredSondages: any[] = []; // Liste filtrée des sondages
  searchText: string = ''; // Texte de recherche
  filterStatus: string = 'all'; // Filtre par statut (all, active, expired)

  constructor(
    
    private sondageService: SondageService,
    private authentificationService: AuthentificationService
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
    this.user = this.authentificationService.getUserData();
    console.log("User object fetched from AuthentificationService:", this.user);

    this.sondageService.getAllSondages().subscribe({
      next: (data) => {
        this.sondages = data;
        this.filteredSondages = data; // Initialiser la liste filtrée avec tous les sondages
        this.isLoading = false;
        console.log("Vote send infos:", data);
      },
      error: (err) => {
        console.error('Failed to load sondages:', err);
        this.errorMessage =
          'Impossible de charger les sondages. Veuillez réessayer plus tard.';
        this.isLoading = false;
      }
    });
  }

  // Appliquer les filtres de recherche et de statut
  applyFilters(): void {
    this.filteredSondages = this.sondages.filter((sondage) => {
      const matchesSearch = sondage.titre.toLowerCase().includes(this.searchText.toLowerCase()) ||
                            sondage.description.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesStatus = this.filterStatus === 'all' ||
                            (this.filterStatus === 'active' && !sondage.isExpired) ||
                            (this.filterStatus === 'expired' && sondage.isExpired);
      return matchesSearch && matchesStatus;
    });
  }

  // Définir le filtre par statut
  setFilterStatus(status: string): void {
    this.filterStatus = status;
    this.applyFilters();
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
          window.location.reload();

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