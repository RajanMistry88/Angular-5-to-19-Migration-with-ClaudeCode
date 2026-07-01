import { Component, OnInit } from '@angular/core';
import { GlobalManagerProvider } from '../../providers/GlobalManager.module';

@Component({
  standalone: false,
  selector: 'app-Header',
  templateUrl: './Header.component.html',
  styleUrls: ['./Header.component.css']
})
export class HeaderComponent implements OnInit {

  UserID: string | null = null;
  UserName: string | null = null;

  constructor(private global: GlobalManagerProvider) {}

  ngOnInit(): void {
    this.UserID = localStorage.getItem('UserID');
    this.UserName = localStorage.getItem('UserName');
  }

  fnLogout(): void {
    this.global.fnClearSession('login');
  }
}
