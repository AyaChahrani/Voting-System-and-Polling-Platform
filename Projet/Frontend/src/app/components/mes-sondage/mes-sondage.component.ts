import { Component, OnInit } from '@angular/core';
import { SondageService } from '../../services/sondage.service';
import { AuthentificationService } from '../../services/authentification.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TopbaradminComponent } from '../topbaradmin/topbaradmin.component';
import { SidebaradminComponent } from '../sidebaradmin/sidebaradmin.component';
import { NavbaruserComponent } from '../navbaruser/navbaruser.component';

@Component({
  selector: 'app-mes-sondages',
  imports: [FormsModule, CommonModule , NavbaruserComponent ],
  templateUrl: './mes-sondage.component.html',
  styleUrls: ['./mes-sondage.component.css'],
})
export class MesSondageComponent implements OnInit {
  sondages: any[] = [];
  currentSondage: any = {
    id_sondage: null,
    titre: '',
    description: '',
    dateEnd: '',
    options: [],
    isvote:'',
  };
  isLoading: boolean = true;
  errorMessage: string | null = null;
  user: any;

  constructor(
    private sondageService: SondageService,
    private authentificationService: AuthentificationService
  ) {}

  ngOnInit(): void {
    this.user = this.authentificationService.getUserData();
    this.loadSondages();
  }

  loadSondages(): void {
    this.sondageService.GetSondageUser(this.user.id_user).subscribe({
      next: (data) => {
        this.sondages = data;
        
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load sondages:', err);
        this.errorMessage =
          'Impossible de charger les sondages. Veuillez réessayer plus tard.';
        this.isLoading = false;
      },
    });
  }

  openModal(sondage: any): void {
    // Clone the sondage to avoid direct mutation
    this.currentSondage = {
      ...sondage,
      options: [...sondage.options],
    };
  }

  addOption(): void {
    // Check if the last option is empty before adding a new one
    const lastOption = this.currentSondage.options[this.currentSondage.options.length - 1];
    if (!lastOption || lastOption.option_name.trim() !== '') {
      this.currentSondage.options.push({ option_name: ''});
    } else {
      alert('Veuillez remplir la dernière option avant d’en ajouter une autre.');
    }
  }

  

  removeOption(index: number): void {
    if (this.currentSondage.options.length > 2) {
      this.currentSondage.options.splice(index, 1);
    } else {
      alert('Un sondage doit avoir au moins 2 options.');
    }
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }

  updateSondage(): void {

    console.log("sondage: ",this.currentSondage)
    this.sondageService.UpdateSondageUser(this.currentSondage).subscribe({
      next: () => {
        this.loadSondages(); // Reload the list after updating
        const closeModalButton = document.querySelector('#updateModal .btn-close') as HTMLElement;
        closeModalButton?.click();
      },
      error: (err) => {
        console.error('Failed to update sondage:', err);
        alert('Erreur lors de la mise à jour du sondage.');
      },
    });
  }
}
