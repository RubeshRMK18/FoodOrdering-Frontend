import { Component } from '@angular/core';
import { AuthServices } from '../../Core/auth-services';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule , CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  formData : any = {
    username: '',
    password: ''
  };

  constructor(private authServices: AuthServices) {}

  Register() {
    this.authServices.Register(this.formData).subscribe({  
      next: (res) => {
        console.log('Registration successful:', res);
      }
    });
}
}
