import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-components',
  imports: [FormsModule],
  templateUrl: './login-components.html',
  styleUrl: './login-components.scss',
})
export class LoginComponents {
email = '';
password = '';

constructor(private router: Router) {}

login() {
  if (this.email && this.password) {
    this.router.navigate(['/dashboard']);
  }

}
}