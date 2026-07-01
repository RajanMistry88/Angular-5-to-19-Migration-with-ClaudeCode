import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class HttpManagerProvider {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  POST(requestmodel: unknown, path: string): Promise<unknown> {
    return firstValueFrom(this.http.post(this.baseUrl + path, requestmodel));
  }

  GET(path: string): Promise<unknown> {
    return firstValueFrom(this.http.get(this.baseUrl + path));
  }

  PUT(requestmodel: unknown, path: string): Promise<unknown> {
    return firstValueFrom(this.http.put(this.baseUrl + path, requestmodel));
  }

  DELETE(path: string): Promise<unknown> {
    return firstValueFrom(this.http.delete(this.baseUrl + path));
  }
}
