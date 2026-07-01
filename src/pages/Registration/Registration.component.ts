import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ValidationManagerProvider } from '../../providers/ValidationManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { ApiResponse } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-Registration',
  templateUrl: './Registration.component.html',
  styleUrls: ['./Registration.component.css']
})
export class RegistrationComponent implements OnInit {

  registrationForm!: FormGroup;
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
    this.registrationForm = this.formBuilder.group({
      UserName: ['', Validators.required],
      MobileNo: ['', Validators.compose([Validators.required, Validators.maxLength(10), Validators.minLength(10), this.validationModule.mobileNo_check()])],
      EmailAddress: ['', Validators.compose([Validators.required, this.validationModule.email_check()])],
      Address: ['', Validators.required],
      Password: ['', Validators.compose([Validators.required, Validators.minLength(8), this.validationModule.password_check()])],
      ConfirmPassword: ['', Validators.compose([Validators.required, this.validationModule.checkEqual('Password')])]
    });
  }

  fnregistration(_form?: unknown): void {
    const requestmodel = {
      UserName: this.registrationForm.value.UserName,
      EmailAddress: this.registrationForm.value.EmailAddress,
      MobileNo: this.registrationForm.value.MobileNo,
      Password: this.registrationForm.value.Password,
      ConfirmPassword: this.registrationForm.value.ConfirmPassword,
      Address: this.registrationForm.value.Address,
    };
    this.http.POST(requestmodel, '/User/Registration').then(data => {
      this.responseData = data as ApiResponse<string>;
      if (this.responseData.statusCode === 200) {
        Swal.fire('Success', this.responseData.response, 'success');
        this.router.navigate(['login']);
      } else {
        Swal.fire({ title: 'Error', text: this.responseData.error?.response, icon: 'error' });
      }
    }).catch(() => {
      Swal.fire({ title: 'Error', text: 'Something went wrong!', icon: 'error' });
    });
  }
}
