import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SondageService } from '../../services/sondage.service';
import { Router } from '@angular/router';
import { AuthentificationService } from '../../services/authentification.service';
import { FormsModule } from '@angular/forms';
import { NavbaruserComponent } from '../../components/navbaruser/navbaruser.component';
@Component({
  selector: 'app-create-sondage-user',
  imports:[FormsModule,CommonModule , NavbaruserComponent],
  templateUrl: './create-sondage-user.component.html',
  styleUrls: ['./create-sondage-user.component.css'],
})
export class CreateSondageUserComponent implements OnInit {
  userData: any;
  sondage = {
    name: '',
    user_id: '', // Initially empty
    description: '',
    datelimite: '',
    options: [''], // Initialize with one empty option
    isvote:'',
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
  removeOption(index: number): void {
    if (this.sondage.options.length > 2) {
      this.sondage.options.splice(index, 1);
    } else {
      alert('A sondage must have at least 2 options!');
    }
  }

  onSubmit(): void {
    if (
      this.sondage.name.trim() &&
      this.sondage.description.trim() &&
      this.sondage.options.length >= 2 &&
      this.sondage.datelimite
    ) {
      console.log("sondage ",this.sondage);
      this.Sondage.saveSondage(this.sondage).subscribe(
        (response) => {
          console.log('Sondage saved successfully:', response);
          //alert('Sondage created successfully!');
          this.router.navigate(['/dashborduser']); // Navigate after success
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
