import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from './../../services/profile.service';
import { AuthentificationService } from './../../services/authentification.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-profile-user',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-user.component.html',
  styleUrls: ['./profile-user.component.css'], // Correction de styleUrl -> styleUrls
})
export class ProfileUserComponent implements OnInit, OnDestroy {
  isEditing: boolean = false;
  user: {
    id_user?: string;
    firstname?: string;
    lastname?: string;
    birthday?: string;
    city?: string;
    phone?: string;
    email?: string;
    image?: string;
  } = {};
  private subscriptions: Subscription = new Subscription();
  constructor(
    private profileService: ProfileService,
    private auth: AuthentificationService
  ) {}

  ngOnInit(): void {
    const info = this.auth.getUserData();
    console.log(info);
    if (info && info.id_user) {
      const id_user = info.id_user;
      this.subscriptions.add(
        this.profileService.getUserById(id_user).subscribe({
          next: (data) => {
            this.user = data;
          },
          error: (err) => {
            console.error(
              'Erreur lors du chargement des informations utilisateur:',
              err
            );
          },
        })
      );
    } else {
      console.error('Utilisateur non authentifié ou données utilisateur manquantes');
    }
  }

  editProfile(): void {
    this.isEditing = true;
  }

  saveProfile(): void {
    const userId = this.auth.getUserData()?.id_user;
    if (userId) {
      this.subscriptions.add(
        this.profileService.updateUserProfile(userId, this.user).subscribe({
          next: (response) => {
            alert('Profil mis à jour avec succès');
            this.isEditing = false;
          },
          error: (err) => {
            console.error('Erreur lors de la mise à jour du profil:', err);
          },
        })
      );
    } else {
      console.error('Impossible de mettre à jour le profil : ID utilisateur manquant');
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
