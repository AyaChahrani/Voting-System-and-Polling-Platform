import { Router } from '@angular/router';
import { Component, OnInit, TrackByFunction } from '@angular/core';
import { TopbaradminComponent } from '../../components/topbaradmin/topbaradmin.component';
import { SidebaradminComponent } from '../../components/sidebaradmin/sidebaradmin.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SondageService } from '../../services/sondage.service';
import { AuthentificationService } from '../../services/authentification.service';

@Component({
  selector: 'app-ajouter-sondage',
  imports: [SidebaradminComponent, TopbaradminComponent ,FormsModule ,CommonModule],
  templateUrl: './ajouter-sondage.component.html',
  styleUrl: './ajouter-sondage.component.css'
})
export class AjouterSondageComponent implements OnInit {
 userData: any;
   sondage = {
     name: '',
     user_id: '', // Initially empty
     description: '',
     datelimite: '',
     options: [''], // Initialize with one empty option
   };
   constructor(
     private Sondage: SondageService,
     private router: Router,
     private auth: AuthentificationService
   ) {

   }

   ngOnInit(): void {

     this.userData = this.auth.getUserData();
     // console.log("user ",this.userData)

     if (this.userData) {
       this.sondage.user_id = this.userData.id_user; // Correct property name
     } else {
       console.warn('No user data available.');
     }
   }

   addOption(): void {
    const lastOption = this.sondage.options[this.sondage.options.length - 1];

    // Vérifier si l'option précédente n'est pas vide avant d'en ajouter une autre
    if (lastOption.trim() !== '') {
      // Ajoute une nouvelle option uniquement si la précédente est remplie
      this.sondage.options.push('');
    } else {
      alert('Firstly you should fill the option that you have.');
    }
  }


   removeOption(index: number) {
    if (this.sondage.options.length > 2) {
      this.sondage.options.splice(index, 1);
    } else {
      alert('Un sondage doit avoir au moins 2 options!');
    }
  }
  trackByIndex(index: number, item: any): number {
    return index;
  }

   onSubmit(): void {
     if (
       this.sondage.name.trim() &&
       this.sondage.description.trim() &&
       this.sondage.options.length >= 2 &&
       this.sondage.datelimite
     ) {
       console.log("sondage ",this.sondage)
       this.Sondage.saveSondage(this.sondage).subscribe(
         (response) => {
           console.log('Sondage saved successfully:', response);
           alert('Sondage created successfully!');
           this.router.navigate(['/listsondage']); // Navigate after success
         },
         (error) => {
           console.error('Error saving sondage:', error);
         }
       );
     } else {
       alert('Please fill all required fields and ensure there are at least 2 options.');
     }
   }

}
