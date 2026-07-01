import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ValidationManagerProvider } from '../../providers/ValidationManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { GlobalManagerProvider } from '../../providers/GlobalManager.module';
import { ApiResponse, User } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-Profile',
  templateUrl: './Profile.component.html',
  styleUrls: ['./Profile.component.css']
})
export class ProfileComponent implements OnInit {

  profileForm!: FormGroup;
  validationMessages!: Record<string, Array<{ type: string; message: string }>>;
  responseData!: ApiResponse<User>;
  userID: string | null = localStorage.getItem('UserID');
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpManagerProvider,
    private validationModule: ValidationManagerProvider,
    private global: GlobalManagerProvider,
  ) {}

  ngOnInit(): void {
    this.validationMessages = this.validationModule.validationMessage();
    this.profileForm = this.formBuilder.group({
      UserName: ['', Validators.required],
      MobileNo: ['', Validators.compose([Validators.required, Validators.maxLength(10), Validators.minLength(10), this.validationModule.mobileNo_check()])],
      EmailAddress: ['', Validators.compose([Validators.required, this.validationModule.email_check()])],
      Address: ['', Validators.required],
    });
    if (this.userID) {
      this.fuGetProfile();
    }
  }

  fuGetProfile(): void {
    this.http.GET('/User/ProfileInfo/' + this.userID).then(data => {
      this.responseData = data as ApiResponse<User>;
      if (this.responseData.statusCode === 200) {
        this.userID = String(this.responseData.response.UserID);
        this.profileForm.patchValue({
          UserName: this.responseData.response.UserName,
          MobileNo: this.responseData.response.MobileNo,
          EmailAddress: this.responseData.response.EmailAddress,
          Address: this.responseData.response.Address,
        });
      }
    });
  }

  fnProfileUpdate(_form?: unknown): void {
    const requestmodel = {
      UserID: this.userID,
      UserName: this.profileForm.value.UserName,
      EmailAddress: this.profileForm.value.EmailAddress,
      MobileNo: this.profileForm.value.MobileNo,
      Address: this.profileForm.value.Address,
    };
    this.http.PUT(requestmodel, '/User/ProfileInfo').then(data => {
      this.responseData = data as ApiResponse<User>;
      if (this.responseData.statusCode === 200) {
        Swal.fire('Success', String(this.responseData.response), 'success');
      } else {
        Swal.fire({ title: 'Error', text: this.responseData.error?.response, icon: 'error' });
      }
    }).catch(() => {
      Swal.fire({ title: 'Error', text: 'Something went wrong!', icon: 'error' });
    });
  }
}
