import { Component } from '@angular/core';
import { Sidebar } from './sidebar/sidebar';
import { Topbar } from './topbar/topbar';
import { Contents } from './contents/contents';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, Topbar, Contents],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

}
