import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  loggedIn = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loggedIn = !!localStorage.getItem('token');

    
    this.router.events.subscribe(() => {
      this.loggedIn = !!localStorage.getItem('token');
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.loggedIn = false;
    this.router.navigate(['/login']);
  }
}
