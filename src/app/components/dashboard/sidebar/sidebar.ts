import { Component} from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink} from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink,],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class Sidebar {
  constructor(private router: Router) {}
  logout(): void {
    this.router.navigate(['/login']);
  }
}
