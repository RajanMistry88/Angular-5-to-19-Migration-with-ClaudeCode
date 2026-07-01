import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ValidationManagerProvider } from '../../providers/ValidationManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { ApiResponse } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-ForgotPassword',
  templateUrl: './ForgotPassword.component.html',
  styleUrls: ['./ForgotPassword.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  forgotpasswordForm!: FormGroup;
  validationMessages!: Record<string, Array<{ type: string; message: string }>>;
  responseData!: ApiResponse<string>;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private http: HttpManagerProvider,
    private validationModule: ValidationManagerProvider,
  ) {}

  ngOnInit(): void {
    this.validationMessages = this.validationModule.validationMessage();
    this.forgotpasswordForm = this.formBuilder.group({
      MobileNo: ['', Validators.compose([Validators.required, Validators.maxLength(10), Validators.minLength(10), this.validationModule.mobileNo_check()])],
    });
  }

  fnforgotpassword(_form?: unknown): void {
    const requestmodel = {
      MobileNo: this.forgotpasswordForm.value.MobileNo,
    };
    this.http.POST(requestmodel, '/User/ForgotPassword').then(data => {
      this.responseData = data as ApiResponse<string>;
      if (this.responseData.statusCode === 200) {
        this.router.navigate(['newpassword', this.responseData.response]);
      } else {
        Swal.fire({ title: 'Error', text: this.responseData.error?.response, icon: 'error' });
      }
    });
  }
}
