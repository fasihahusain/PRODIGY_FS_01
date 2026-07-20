import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  loginObj: any = {
    username: '',
    password: ''
  };

  private router = inject(Router);

  onLogin() {
    if (this.loginObj.username === 'admin' && this.loginObj.password === '12345') {
      alert('Login Successful!');
      localStorage.setItem('loggedUser', this.loginObj.username);
      this.router.navigate(['/list']);
    } else {
      alert('Wrong Credentials! Use username: admin & password: 12345');
    }
  }
}