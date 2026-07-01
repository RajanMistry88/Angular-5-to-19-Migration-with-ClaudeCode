import { Injectable } from '@angular/core';
import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class ValidationManagerProvider {

  mobileNo_check(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const re = /^[6-9][0-9]{9}$/;
      return re.test(control.value as string) ? null : { pattern: true };
    };
  }

  email_check(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const re = /^[a-zA-Z0-9._]+[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      return re.test(control.value as string) ? null : { pattern: true };
    };
  }

  password_check(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8,15}/;
      return re.test(control.value as string) ? null : { pattern: true };
    };
  }

  checkNotequal(fieldName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const isValid = control.root.value[fieldName] !== control.value;
      return isValid ? null : { pattern: true };
    };
  }

  checkEqual(fieldName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const isValid = control.root.value[fieldName] === control.value;
      return isValid ? null : { pattern: true };
    };
  }

  number_check(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const re = /^(\d+)$/;
      return re.test(control.value as string) ? null : { pattern: true };
    };
  }

  URL_check(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const re = /^(https?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z\-.@:%_+~#=]+)+(\.[a-zA-Z]{2,3})(\/.*)?(\\?.*)?/;
      return re.test(control.value as string) ? null : { pattern: true };
    };
  }

  validationMessage(): Record<string, Array<{ type: string; message: string }>> {
    return {
      'username': [
        { type: 'required', message: 'Username is required' },
        { type: 'minlength', message: 'Username must be at least 5 characters long' },
        { type: 'maxlength', message: 'Username cannot be more than 25 characters long' },
        { type: 'pattern', message: 'Your username must contain only numbers and letters' },
      ],
      'email': [
        { type: 'required', message: 'Email is required' },
        { type: 'pattern', message: 'Enter a valid email' },
      ],
      'mobile_number': [
        { type: 'required', message: 'Mobile Number is required' },
        { type: 'pattern', message: 'Enter a valid Mobile Number' },
        { type: 'minlength', message: 'Mobile Number must be at least 10 digits' },
        { type: 'maxlength', message: 'Mobile Number must be at most 10 digits' },
      ],
      'address': [
        { type: 'required', message: 'Address is required' },
        { type: 'minlength', message: 'Address must be at least 10 characters long' },
        { type: 'maxlength', message: 'Address must be at most 500 characters long' },
      ],
      'confirm_password': [
        { type: 'required', message: 'Confirm password is required' },
        { type: 'pattern', message: 'Password mismatch' }
      ],
      'password': [
        { type: 'required', message: 'Password is required' },
        { type: 'minlength', message: 'Password must be at least 8 characters long' },
        { type: 'pattern', message: 'Password must contain: minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number and 1 special character' }
      ],
      'terms': [
        { type: 'pattern', message: 'You must accept terms and conditions' }
      ]
    };
  }
}
