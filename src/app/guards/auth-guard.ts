import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const loggedUser = localStorage.getItem('loggedUser');

  if (loggedUser) {
    return true; // Sahi login hai, andar jaane do
  } else {
    alert('Access Denied! Please login first.');
    router.navigate(['/login']);
    return false; // Login nahi hai, block karo aur login page par phenko
  }
};