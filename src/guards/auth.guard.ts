import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import Swal from 'sweetalert2';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const userId = localStorage.getItem('UserID');

  if (!userId) {
    Swal.fire({
      title: 'Session Expired',
      text: 'Please log in to continue.',
      icon: 'warning',
      confirmButtonText: 'Go to Login'
    }).then(() => {
      router.navigate(['/login']);
    });
    return false;
  }
  return true;
};
