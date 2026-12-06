import { Component, OnInit } from '@angular/core';
import { SondageService } from '../../services/sondage.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PieChartComponent } from '../../components/pie-chart/pie-chart.component';

@Component({
  selector: 'app-sondage-results-user',
  imports: [CommonModule , FormsModule , PieChartComponent],
  templateUrl: './sondage-results-user.component.html',
  styleUrl: './sondage-results-user.component.css'
})
export class SondageResultsUserComponent implements OnInit {
  sondages: any[] = []; // Initialisez avec un tableau vide
  filteredSondages: any[] = [];
  searchText: string = '';
  selectedStatut: string = '';
  optionColors: string[] = ['#4caf50', '#ffa726', '#f44336', '#2196f3', '#9c27b0'];

  constructor(private sondageService: SondageService) { }

  ngOnInit(): void {
    this.loadSondages();
    this.filteredSondages = this.sondages;

  }

  loadSondages(): void {
    this.sondageService.getSondages().subscribe(
      (data) => {
        this.sondages = data;
        this.calculateTotalVotes(); // Calculez le total des votes pour chaque sondage
      },
      (error) => {
        console.error('Erreur lors de la récupération des sondages :', error);
      }
    );
  }

   filterSondages() {
    this.filteredSondages = this.sondages.filter(sondage => {
      const matchesSearchText = sondage.titre.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesStatut = !this.selectedStatut || this.getStatut(sondage.dateEnd) === this.selectedStatut;

      return matchesSearchText && matchesStatut ;
    });
  }


  getStatut(dateEnd: Date): string {
    const today = new Date();
    return dateEnd > today ? 'En cours' : 'Terminé';
  }
  
  getPercentage(voteCount: number, totalVotes: number): number {
    return totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0;
  }
  calculateTotalVotes(): void {
    this.sondages.forEach((sondage) => {
      sondage.totalVotes = sondage.options.reduce((total: number, option: any) => {
        console.log(`Option: ${option.option_name}, Votes: ${option.vote_count}`);
        return total + option.vote_count;
      }, 0);
      console.log(`Total Votes for Sondage "${sondage.titre}": ${sondage.totalVotes}`);
    });



  }

 // Nouvelle méthode pour obtenir la couleur d'une option
 getOptionColor(index: number): string {
  return this.optionColors[index % this.optionColors.length];
}

// Nouvelle méthode pour calculer le dasharray d'un segment
getSegmentDashArray(voteCount: number, totalVotes: number): string {
  const circumference = 2 * Math.PI * 90; // Rayon du cercle = 90
  const progress = (voteCount / totalVotes) * circumference;
  return `${progress} ${circumference}`;
}

// Nouvelle méthode pour calculer le dashoffset d'un segment
getSegmentDashOffset(options: any[], index: number): number {
  let offset = 0;
  for (let i = 0; i < index; i++) {
    if (options[i].vote_count > 0) { // Ignorer les options avec 0 vote
      offset += (options[i].vote_count / options.reduce((sum, opt) => sum + opt.vote_count, 0)) * (2 * Math.PI * 90);
    }
  }
  return offset;
}

  getProgressColor(voteCount: number, totalVotes: number): string {
    const percentage = (voteCount / totalVotes) * 100;
    if (percentage >= 70) {
      return '#4caf50'; // Vert pour les pourcentages élevés
    } else if (percentage >= 40) {
      return '#ffa726'; // Orange pour les pourcentages moyens
    } else {
      return '#f44336'; // Rouge pour les pourcentages faibles
    }
  }


 // Nouvelle méthode pour préparer les données du graphique
 getChartData(sondage: any): { name: string, value: number }[] {
  return sondage.options.map((opt: any) => ({
    name: opt.option_name,
    value: opt.vote_count
  }));
}

  
}

