import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalManagerProvider } from '../../providers/GlobalManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { ApiResponse } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-Account',
  templateUrl: './Account.component.html',
  styleUrls: ['./Account.component.css']
})
export class AccountComponent {

  successMessage: string | null = null;
  errorMessage: string | null = null;
  responseData!: ApiResponse<string>;
  UserID: string | null = localStorage.getItem('UserID');

  constructor(
    private router: Router,
    private http: HttpManagerProvider,
    private global: GlobalManagerProvider,
  ) {}

  fnDeactivateAccount(): void {
    Swal.fire({
      icon: 'warning',
      title: 'Are you sure?',
      text: 'You want to Deactivate Your Account.',
      showCancelButton: true,
      confirmButtonText: 'Yes, Deactivate',
      cancelButtonText: 'Cancel',
    }).then(result => {
      if (result.isConfirmed) {
        this.fnDeactivateProfile();
      }
    });
  }

  fnDeleteAccount(): void {
    Swal.fire({
      icon: 'warning',
      title: 'Are you sure?',
      text: 'You want to Delete Your Account. This cannot be undone.',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#d33',
    }).then(result => {
      if (result.isConfirmed) {
        this.fnDeleteProfile();
      }
    });
  }

  fnDeactivateProfile(): void {
    this.http.GET('/User/DeactivateAccount/' + this.UserID).then(data => {
      this.responseData = data as ApiResponse<string>;
      if (this.responseData.statusCode === 200) {
        this.successMessage = this.responseData.response;
        Swal.fire({ title: 'Success', text: this.responseData.response, icon: 'success' });
        this.global.fnClearSession('login');
      } else {
        this.errorMessage = this.responseData.error?.response ?? null;
        Swal.fire({ title: 'Error', text: this.errorMessage ?? 'Error', icon: 'error' });
      }
    }).catch(() => {
      Swal.fire({ title: 'Error', text: 'Something went wrong!', icon: 'error' });
    });
  }

  fnDeleteProfile(): void {
    this.http.DELETE('/User/DeleteAccount/' + this.UserID).then(data => {
      this.responseData = data as ApiResponse<string>;
      if (this.responseData.statusCode === 200) {
        this.successMessage = this.responseData.response;
        Swal.fire({ title: 'Success', text: this.responseData.response, icon: 'success' });
        this.global.fnClearSession('login');
      } else {
        this.errorMessage = this.responseData.error?.response ?? null;
        Swal.fire({ title: 'Error', text: this.errorMessage ?? 'Error', icon: 'error' });
      }
    }).catch(() => {
      Swal.fire({ title: 'Error', text: 'Something went wrong!', icon: 'error' });
    });
  }
}
