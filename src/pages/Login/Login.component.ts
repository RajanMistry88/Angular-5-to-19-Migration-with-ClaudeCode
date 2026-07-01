import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ValidationManagerProvider } from '../../providers/ValidationManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { ApiResponse, LoginResponse } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-Login',
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  validationMessages!: Record<string, Array<{ type: string; message: string }>>;
  responseData!: ApiResponse<LoginResponse>;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private validationModule: ValidationManagerProvider,
    private http: HttpManagerProvider,
  ) {}

  ngOnInit(): void {
    this.validationMessages = this.validationModule.validationMessage();
    this.loginForm = this.formBuilder.group({
      MobileNumber: ['', Validators.compose([Validators.required, Validators.maxLength(10), Validators.minLength(10), this.validationModule.mobileNo_check()])],
      Password: ['', Validators.required]
    });
  }

  fnlogin(_form?: unknown): void {
    const requestmodel = {
      MobileNo: this.loginForm.value.MobileNumber,
      Password: this.loginForm.value.Password,
    };
    this.http.POST(requestmodel, '/User/Login').then(data => {
      this.responseData = data as ApiResponse<LoginResponse>;
      if (this.responseData.statusCode === 200) {
        localStorage.setItem('UserID', this.responseData.response.UserID);
        localStorage.setItem('UserName', this.responseData.response.UserName);
        Swal.fire('Success', 'You have logged in successfully', 'success');
        this.router.navigate(['home']);
      } else {
        Swal.fire({ title: 'Error', text: this.responseData.error?.response, icon: 'error' });
      }
    }).catch(() => {
      Swal.fire({ title: 'Error', text: 'Something went wrong!', icon: 'error' });
    });
  }
}
