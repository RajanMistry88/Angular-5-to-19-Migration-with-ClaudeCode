export interface User {
  UserID: number;
  UserName: string;
  EmailAddress: string;
  MobileNo: string;
  Address: string;
  IsActive: boolean;
}

export interface ApiResponse<T = unknown> {
  statusCode: number;
  response: T;
  error?: { response: string };
}

export interface LoginResponse {
  UserID: string;
  UserName: string;
}
