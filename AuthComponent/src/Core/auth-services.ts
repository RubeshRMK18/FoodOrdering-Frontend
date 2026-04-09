import { Register } from './../Auth/register/register';
import { Login } from './../Auth/login/login';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {

  private apiurl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) { }

  Login(data: Login) {
    return this.http.post(`${this.apiurl}/signin`, data).pipe(tap((res: any) => {
      localStorage.setItem('token', res.Token);
    }));
  }

  Register  (data: Register) {
    return this.http.post(`${this.apiurl}/signup`, data);
}

GetToken() {
  return localStorage.getItem('token');
}

Logout() {
  localStorage.removeItem('token');
}

IsLoggedIn() {
  return !!localStorage.getItem('token'); 
}

IsAdmin() {
  const token = localStorage.getItem('token');  
}

}
