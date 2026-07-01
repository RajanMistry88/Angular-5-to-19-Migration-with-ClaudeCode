import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-Docs',
  templateUrl: './Docs.component.html',
  styleUrls: ['./Docs.component.css']
})
export class DocsComponent implements OnInit {

  title = 'Angular 19';
  city = 'Gujarat';
  currentTime = '';
  modelProperty = 'Initial Value';
  showStatus = true;
  titleVisible = false;
  cities = ['Gujarat', 'Mumbai', 'Pune'];
  isPrimary = false;
  today = new Date();
  productJsonList: unknown[] = [];

  constructor(private httpClient: HttpClient) {
    this.showCurrentTime();
  }

  ngOnInit(): void {
    this.fnJsonList();
  }

  fnJsonList(): void {
    this.httpClient.get<unknown[]>('./assets/Product.json').subscribe({
      next: data => { this.productJsonList = data; },
      error: err => { console.error(err); }
    });
  }

  showCurrentTime(): void {
    this.currentTime = new Date().toLocaleTimeString();
  }

  toggleStatus(): void {
    this.showStatus = !this.showStatus;
  }

  // Angular-native toggle replacing jQuery slideToggle
  toggleTitle(): void {
    this.titleVisible = !this.titleVisible;
  }

  SweetAlertSuccess(): void {
    Swal.fire('Success', 'Your Success Message', 'success');
  }

  SweetAlertError(): void {
    Swal.fire('Error', 'Your Error Message', 'error');
  }

  SweetAlertWarning(): void {
    Swal.fire('Warning', 'Your Warning Message', 'warning');
  }
}
