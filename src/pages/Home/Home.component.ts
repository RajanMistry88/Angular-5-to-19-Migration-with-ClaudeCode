import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpManagerProvider } from '../../providers/HttpManager.module';
import { ApiResponse } from '../../models/user.model';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  productList: unknown[] = [];
  productJsonList: unknown[] = [];
  responseData!: ApiResponse<unknown[]>;

  constructor(
    private httpClient: HttpClient,
    private http: HttpManagerProvider,
  ) {}

  ngOnInit(): void {
    this.GetProductList();
    this.fnProductList();
  }

  fnProductList(): void {
    this.http.GET('/User/ProductList').then(data => {
      this.responseData = data as ApiResponse<unknown[]>;
      if (this.responseData.statusCode === 200) {
        this.productList = this.responseData.response;
      }
    });
  }

  GetProductList(): void {
    this.httpClient.get<unknown[]>('./assets/Product.json').subscribe({
      next: data => { this.productJsonList = data; },
      error: err => { console.error(err); }
    });
  }
}
