import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ValidationManagerProvider } from '../../providers/ValidationManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { ApiResponse } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-ProfileActivation',
  templateUrl: './ProfileActivation.component.html',
  styleUrls: ['./ProfileActivation.component.css']
})
export class ProfileActivationComponent implements OnInit {

  mobilenoForm!: FormGroup;
  passwordForm!: FormGroup;
  validationMessages!: Record<string, Array<{ type: string; message: string }>>;
  responseData!: ApiResponse<string>;
  userID: string | null = localStorage.getItem('UserID');
  ShowForm = 'MobileVerify';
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
    this.mobilenoForm = this.formBuilder.group({
      MobileNo: ['', Validators.compose([Validators.required, Validators.maxLength(10), Validators.minLength(10), this.validationModule.mobileNo_check()])],
    });
    this.passwordForm = this.formBuilder.group({
      Password: ['', Validators.required],
    });
  }

  fnProfileActive(): void {
    const requestmodel = {
      UserID: this.userID,
      Action: this.ShowForm,
      MobileNo: this.mobilenoForm.value.MobileNo,
      Password: this.passwordForm.value.Password,
    };
    this.http.POST(requestmodel, '/User/ActivateAccount').then(data => {
      this.responseData = data as ApiResponse<string>;
      if (this.responseData.statusCode === 200) {
        if (this.ShowForm === 'MobileVerify') {
          this.userID = this.responseData.response;
          this.ShowForm = 'PasswordVerify';
        } else {
          Swal.fire('Success', this.responseData.response, 'success');
          this.router.navigate(['login']);
        }
      } else {
        Swal.fire('Error', this.responseData.error?.response ?? 'An error occurred', 'error');
      }
    });
  }
}
