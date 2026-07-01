import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ValidationManagerProvider } from '../../providers/ValidationManager.module';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { ApiResponse } from '../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-NewPassword',
  templateUrl: './NewPassword.component.html',
  styleUrls: ['./NewPassword.component.css']
})
export class NewPasswordComponent implements OnInit {

  newpasswordForm!: FormGroup;
  validationMessages!: Record<string, Array<{ type: string; message: string }>>;
  responseData!: ApiResponse<string>;
  userID: string | null = null;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private validationModule: ValidationManagerProvider,
    private http: HttpManagerProvider,
  ) {}

  ngOnInit(): void {
    this.validationMessages = this.validationModule.validationMessage();
    this.newpasswordForm = this.formBuilder.group({
      NewPassword: ['', Validators.compose([Validators.required, Validators.minLength(8), this.validationModule.password_check()])],
      ConfirmPassword: ['', Validators.compose([Validators.required, this.validationModule.checkEqual('NewPassword')])]
    });
    this.activatedRoute.params.subscribe(params => {
      this.userID = params['id'];
      if (this.userID === '0') {
        this.router.navigate(['forgotpassword']);
      }
    });
  }

  fnCreateNewPassword(_form?: unknown): void {
    const requestmodel = {
      UserID: this.userID,
      NewPassword: this.newpasswordForm.value.NewPassword,
      ConfirmPassword: this.newpasswordForm.value.ConfirmPassword,
    };
    this.http.POST(requestmodel, '/User/CreateNewPassword').then(data => {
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
