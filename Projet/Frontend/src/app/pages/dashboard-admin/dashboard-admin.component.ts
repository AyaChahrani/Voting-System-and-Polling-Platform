import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidebaradminComponent } from '../../components/sidebaradmin/sidebaradmin.component';
import { TopbaradminComponent } from '../../components/topbaradmin/topbaradmin.component';
import { Router, NavigationStart, NavigationEnd } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import Chart from 'chart.js/auto';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SearchServiceService } from '../../services/search-service.service';
import { AuthentificationService } from '../../services/authentification.service';

@Component({
  selector: 'app-dashboard-admin',
  imports: [SidebaradminComponent , TopbaradminComponent , CommonModule],
  templateUrl: './dashboard-admin.component.html',
  styleUrl: './dashboard-admin.component.css'
})
export class DashboardAdminComponent implements OnInit {
  users: any[] = [];
  surveys: any[] = [];
  votes: any[] = [];
  messages: any[] = [];


  pollResults: any;


  displayedResults: any[] = []; // Résultats actuellement affichés
  currentIndex: number = 0; // Index de départ pour l'affichage
  itemsPerPage: number = 6; // Nombre de résultats à afficher par page
  hasMoreResults: boolean = true; // Indique s'il reste des résultats à afficher

  firstname: string = '';
  lastname: string = '';

  
  // ngOnInit(): void {
  //   this.http.get('http://localhost:3000/api/users').subscribe((data: any) => {
  //     this.users = data;
  //   });

  //   this.http.get('http://localhost:3000/api/surveys').subscribe((data: any) => {
  //     this.surveys = data;
  //   });

  //   this.http.get('http://localhost:3000/api/votes').subscribe((data: any) => {
  //     this.votes = data;
  //   });

  //   this.http.get('http://localhost:3000/api/poll-results').subscribe((data: any) => {
  //     this.pollResults = data;
  //     if (isPlatformBrowser(this.platformId)) {
  //       this.renderCharts(); // Appeler la fonction uniquement dans le navigateur
  //     }
  //   });
  // }
  constructor(
    private http: HttpClient,
    private searchService: SearchServiceService,
    private authService: AuthentificationService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}
  ngOnInit(): void {

    const userData = this.authService.getUserData();

    if (userData) {
      this.firstname = userData.firstname;
      this.lastname = userData.lastname;
      console.log('User Data:', this.firstname, this.lastname);
    } else {
      
    
  }
    
    this.http.get('http://localhost:3000/api/users').subscribe((data: any) => {
      this.users = data;
    });
  
    this.http.get('http://localhost:3000/api/surveys').subscribe((data: any) => {
      this.surveys = data;
    });
  
    this.http.get('http://localhost:3000/api/votes').subscribe((data: any) => {
      this.votes = data;
    });
  
    this.http.get('http://localhost:3000/api/poll-results').subscribe((data: any) => {
      this.pollResults = data;
      this.loadMoreResults(); // Charger les premiers résultats

      
    });



    
  }

  loadMoreResults() {
    const nextResults = this.pollResults.slice(this.currentIndex, this.currentIndex + this.itemsPerPage);
    this.displayedResults = [...this.displayedResults, ...nextResults];
    this.currentIndex += this.itemsPerPage;
  
    // Vérifier s'il reste des résultats à afficher
    this.hasMoreResults = this.currentIndex < this.pollResults.length;
  
    if (isPlatformBrowser(this.platformId)) {
      this.renderCharts(); // Afficher les graphiques pour les nouveaux résultats
    }
  }



  renderCharts() {
    this.displayedResults.forEach((poll: any, index: number) => {
      const ctx = document.getElementById(`pollChart${index}`) as HTMLCanvasElement;
      const labels = poll.options.map((option: any) => option.option_name);
      const data = poll.options.map((option: any) => option.vote_count);
      const totalVotes = data.reduce((acc: number, curr: number) => acc + curr, 0);
      const percentages = data.map((voteCount: number) => ((voteCount / totalVotes) * 100).toFixed(2));
  
      new Chart(ctx, {
        type: 'pie',
        data: {
          labels: labels,
          datasets: [{
            label: `Votes pour ${poll.titre}`,
            data: data,
            backgroundColor: [
              'rgba(255, 99, 132, 0.2)',
              'rgba(54, 162, 235, 0.2)',
              'rgba(255, 206, 86, 0.2)',
              'rgba(75, 192, 192, 0.2)',
              'rgba(153, 102, 255, 0.2)',
              'rgba(255, 159, 64, 0.2)'
            ],
            borderColor: [
              'rgba(255, 99, 132, 1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
            title: {
              display: true,
              text: poll.titre
            },
            tooltip: {
              callbacks: {
                label: (context) => {
                  const label = context.label || '';
                  const value = context.raw || 0;
                  const percentage = percentages[context.dataIndex];
                  return `${label}: ${value} votes (${percentage}%)`;
                }
              }
            }
          }
        }
      });
    });
  }

  showLessResults() {
    this.displayedResults = this.pollResults.slice(0, this.itemsPerPage); // Afficher seulement les 6 premiers résultats
    this.currentIndex = this.itemsPerPage; // Réinitialiser l'index
    this.hasMoreResults = this.currentIndex < this.pollResults.length; // Mettre à jour l'état des résultats restants
  
    if (isPlatformBrowser(this.platformId)) {
      this.renderCharts(); // Re-rendre les graphiques
    }
  }
  // renderCharts() {
  //   this.pollResults.forEach((poll: any, index: number) => {
  //     const ctx = document.getElementById(`pollChart${index}`) as HTMLCanvasElement;
  //     const labels = poll.options.map((option: any) => option.option_name);
  //     const data = poll.options.map((option: any) => option.vote_count);
  //     const totalVotes = data.reduce((acc: number, curr: number) => acc + curr, 0);
  //     const percentages = data.map((voteCount: number) => ((voteCount / totalVotes) * 100).toFixed(2));

  //     new Chart(ctx, {
  //       type: 'pie', // Type de graphique (pie)
  //       data: {
  //         labels: labels, // Noms des options
  //         datasets: [{
  //           label: `Votes pour ${poll.titre}`,
  //           data: data, // Nombre de votes par option
  //           backgroundColor: [
  //             'rgba(255, 99, 132, 0.2)',
  //             'rgba(54, 162, 235, 0.2)',
  //             'rgba(255, 206, 86, 0.2)',
  //             'rgba(75, 192, 192, 0.2)',
  //             'rgba(153, 102, 255, 0.2)',
  //             'rgba(255, 159, 64, 0.2)'
  //           ],
  //           borderColor: [
  //             'rgba(255, 99, 132, 1)',
  //             'rgba(54, 162, 235, 1)',
  //             'rgba(255, 206, 86, 1)',
  //             'rgba(75, 192, 192, 1)',
  //             'rgba(153, 102, 255, 1)',
  //             'rgba(255, 159, 64, 1)'
  //           ],
  //           borderWidth: 1
  //         }]
  //       },
  //       options: {
  //         responsive: true,
  //         plugins: {
  //           legend: {
  //             position: 'top',
  //           },
  //           title: {
  //             display: true,
  //             text: poll.titre // Titre du graphique
  //           },
  //           tooltip: {
  //             callbacks: {
  //               label: (context) => {
  //                 const label = context.label || '';
  //                 const value = context.raw || 0;
  //                 const percentage = percentages[context.dataIndex];
  //                 return `${label}: ${value} votes (${percentage}%)`;
  //               }
  //             }
  //           }
  //         }
  //       }
  //     });
  //   });
  // }
  searchTerm: string = '';

  }



