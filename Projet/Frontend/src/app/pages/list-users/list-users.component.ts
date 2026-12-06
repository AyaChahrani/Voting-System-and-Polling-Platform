import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidebaradminComponent } from '../../components/sidebaradmin/sidebaradmin.component';
import { TopbaradminComponent } from '../../components/topbaradmin/topbaradmin.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { SearchServiceService } from '../../services/search-service.service';

@Component({
  selector: 'app-list-users',
  imports: [SidebaradminComponent , TopbaradminComponent , RouterModule , CommonModule , FormsModule],
  templateUrl: './list-users.component.html',
  styleUrls: ['./list-users.component.css' ,
    './assets/extra-libs/datatables.net-bs4/css/dataTables.bootstrap4.css',
  './assets/extra-libs/datatables.net-bs4/css/responsive.dataTables.min.css']
})
export class ListUsersComponent implements OnInit {
  users: any[] = [];  // Array to store user data
  filteredUsers: any[] = []; // Liste filtrée des utilisateurs
  searchQuery: string = '';
  constructor(private userService: UserService , 
    private searchService: SearchServiceService) { }

  ngOnInit(): void {
    // Call the user service to get the users when the component initializes
    this.userService.getUsers().subscribe((data) => {
      this.users = data;
    }, (error) => {
      console.error('Error fetching users:', error);
    });




    this.filteredUsers = this.users;

    // S'abonner aux changements de la requête de recherche
    this.searchService.currentSearchQuery.subscribe((query) => {
      this.searchQuery = query;
      this.filterUsers();
    });
  }


  
  // Méthode pour filtrer les utilisateurs en fonction de la requête de recherche
  filterUsers() {
    if (!this.searchQuery) {
      this.filteredUsers = this.users;
    } else {
      this.filteredUsers = this.users.filter(
        (user) =>
          user.firstName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          user.lastName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(this.searchQuery.toLowerCase()) 
      );
    }
  }

}
