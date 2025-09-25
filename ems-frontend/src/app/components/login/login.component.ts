import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    const loginData = { username: this.username, password: this.password };

    this.http.post('http://127.0.0.1:8000/api/login/', loginData).subscribe({
      next: (res: any) => {
        // Save token in localStorage
        localStorage.setItem('token', res.token);
        alert('Login successful!');
        this.router.navigate(['/dashboard']); // redirect to dashboard or home page
      },
      error: (err) => {
        alert('Login failed! Please check your credentials.');
        console.error(err);
      }
    });
  }
}
