import { Component, OnInit } from '@angular/core';
import { SidebaradminComponent } from '../../components/sidebaradmin/sidebaradmin.component';
import { TopbaradminComponent } from '../../components/topbaradmin/topbaradmin.component';
import { SurveyService } from '../../services/survey.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SondageService } from '../../services/sondage.service';
import { AuthentificationService } from '../../services/authentification.service';
import { SearchServiceService } from '../../services/search-service.service';

@Component({
  selector: 'app-list-sondage',
  imports: [SidebaradminComponent, TopbaradminComponent, FormsModule, CommonModule],
  templateUrl: './list-sondage.component.html',
  styleUrl: './list-sondage.component.css'
})
export class ListSondageComponent implements OnInit {
  sondages: any[] = []; // Liste complète des sondages
  filteredSondages: any[] = []; // Liste filtrée des sondages (statut + recherche)
  currentSondage: any = null;
  selectedOption: any = null;
  isLoading: boolean = true;
  errorMessage: string | null = null;
  user: any;
  searchQuery: string = '';
  filterStatus: string = 'all'; // Par défaut, afficher tous les sondages

  constructor(
    private searchService: SearchServiceService,
    private sondageService: SondageService,
    private authentificationService: AuthentificationService
  ) {}

  // Charger la liste des sondages
  loadSondages(): void {
    this.sondageService.getSondages().subscribe(
      (data) => {
        this.sondages = data;
        this.applyFilters(); // Appliquer les filtres après le chargement
      },
      (error) => {
        console.error('Erreur lors du chargement des sondages:', error);
      }
    );
  }

  ngOnInit(): void {
    this.user = this.authentificationService.getUserData();
    console.log("User object fetched from AuthentificationService:", this.user);

    this.sondageService.getAllSondages().subscribe({
      next: (data) => {
        this.sondages = data;
        this.isLoading = false;
        this.applyFilters(); // Appliquer les filtres après le chargement
        console.log("Vote send infos:", data);
      },
      error: (err) => {
        console.error('Failed to load sondages:', err);
        this.errorMessage = 'Impossible de charger les sondages. Veuillez réessayer plus tard.';
        this.isLoading = false;
      }
    });

    // S'abonner aux changements de la requête de recherche
    this.searchService.currentSearchQuery.subscribe((query) => {
      this.searchQuery = query;
      this.applyFilters(); // Appliquer les filtres après chaque changement de recherche
    });
  }

  // Méthode pour appliquer les filtres (statut + recherche)
  applyFilters(): void {
    const currentDate = new Date();

    // Filtrage par statut
    let filteredByStatus = this.sondages;
    switch (this.filterStatus) {
      case 'active':
        filteredByStatus = this.sondages.filter(sondage => new Date(sondage.dateEnd) >= currentDate);
        break;
      case 'expired':
        filteredByStatus = this.sondages.filter(sondage => new Date(sondage.dateEnd) < currentDate);
        break;
      // 'all' est géré par défaut
    }

    // Filtrage par recherche
    if (this.searchQuery) {
      this.filteredSondages = filteredByStatus.filter(
        (sondage) =>
          sondage.titre.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          sondage.description.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    } else {
      this.filteredSondages = filteredByStatus;
    }
  }

  // Méthode pour définir le filtre par statut
  setFilterStatus(status: string): void {
    this.filterStatus = status;
    this.applyFilters(); // Appliquer les filtres après chaque changement de statut
  }

  // Méthode pour afficher les détails d'un sondage
  viewSondage(sondage: any): void {
    this.currentSondage = sondage;
    this.selectedOption = null;
  }

  // Méthode pour soumettre un vote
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