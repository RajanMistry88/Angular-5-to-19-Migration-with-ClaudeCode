import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ValidationManagerProvider } from '../../providers/ValidationManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { GlobalManagerProvider } from '../../providers/GlobalManager.module';
import { ApiResponse } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-ChangePassword',
  templateUrl: './ChangePassword.component.html',
  styleUrls: ['./ChangePassword.component.css']
})
export class ChangePasswordComponent implements OnInit {

  changepasswordForm!: FormGroup;
  validationMessages!: Record<string, Array<{ type: string; message: string }>>;
  responseData!: ApiResponse<string>;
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
    this.changepasswordForm = this.formBuilder.group({
      OldPassword: ['', Validators.required],
      NewPassword: ['', Validators.compose([Validators.required, Validators.minLength(8), this.validationModule.password_check()])],
      ConfirmPassword: ['', Validators.compose([Validators.required, this.validationModule.checkEqual('NewPassword')])]
    });
  }

  fnchangepassword(_form?: unknown): void {
    const requestmodel = {
      UserID: localStorage.getItem('UserID'),
      OldPassword: this.changepasswordForm.value.OldPassword,
      NewPassword: this.changepasswordForm.value.NewPassword,
      ConfirmPassword: this.changepasswordForm.value.ConfirmPassword,
    };
    this.http.POST(requestmodel, '/User/ChangePassword').then(data => {
      this.responseData = data as ApiResponse<string>;
      if (this.responseData.statusCode === 200) {
        Swal.fire('Success', this.responseData.response, 'success');
        this.global.fnClearSession('login');
      } else {
        Swal.fire({ title: 'Error', text: this.responseData.error?.response, icon: 'error' });
      }
    }).catch(() => {
      Swal.fire({ title: 'Error', text: 'Something went wrong!', icon: 'error' });
    });
  }
}
