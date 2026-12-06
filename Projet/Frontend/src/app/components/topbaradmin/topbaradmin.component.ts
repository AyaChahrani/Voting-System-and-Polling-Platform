import { Component, OnInit } from '@angular/core';
import { AuthentificationService } from '../../services/authentification.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchServiceService } from '../../services/search-service.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-topbaradmin',
  imports: [CommonModule , FormsModule , RouterModule],
  templateUrl: './topbaradmin.component.html',
  styleUrl: './topbaradmin.component.css'
})
export class TopbaradminComponent  implements OnInit
 {


  firstname: string = '';
  lastname: string = '';
  searchQuery: string = '';

  constructor(private searchService: SearchServiceService , private authService  : AuthentificationService) {}

  // Méthode appelée lors de la soumission du formulaire de recherche
  onSearch() {
    this.searchService.updateSearchQuery(this.searchQuery);
  }


   // Méthode appelée à chaque changement dans l'input de recherche
   onSearchChange() {
    this.searchService.updateSearchQuery(this.searchQuery);
  }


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


}
