import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class GlobalManagerProvider {

  constructor(private router: Router) {}

  fnCheckSession(page: string): void {
    const userId = localStorage.getItem('UserID');
    if (!userId) {
      Swal.fire({
        title: 'Session Expired',
        text: 'Your session has timed out. Please log in again.',
        icon: 'error',
        confirmButtonText: 'Go to Login'
      }).then(() => {
        this.router.navigate(['login']);
      });
    } else {
      this.router.navigate([page]);
    }
  }

  fnClearSession(page: string): void {
    localStorage.clear();
    this.router.navigate([page]);
  }
}
