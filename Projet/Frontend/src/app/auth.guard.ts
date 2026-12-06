import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthentificationService } from './services/authentification.service'; // Import your service

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthentificationService); // Inject your service
  const router = inject(Router); // Inject Router

  const userData = authService.getUserData(); // Check if user data exists

  if (userData) {
    return true; // Allow access to the route
  } else {
    router.navigate(['/login']); // Redirect to the login page
    return false; // Block access to the route
  }
};