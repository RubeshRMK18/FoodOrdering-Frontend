import { FormsModule } from '@angular/forms';
import { AuthServices } from './../../Core/auth-services';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule , CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  formData : any = {
    username: '',
    password: ''
  };

  constructor(private authServices: AuthServices) {}

  Login() {
    this.authServices.Login(this.formData).subscribe({  
      next: (res) => {
        console.log('Login successful:', res);
      }
    });
  }
}
