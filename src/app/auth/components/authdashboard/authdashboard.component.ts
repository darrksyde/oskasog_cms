import { Component, OnInit } from '@angular/core';
import { AppserviceService } from 'src/app/services/appservice.service';
import { LinkNavigationService } from '../../navlink.service';

@Component({
  selector: 'app-authdashboard',
  templateUrl: './authdashboard.component.html',
  styleUrls: ['./authdashboard.component.css']
})
export class AuthdashboardComponent implements OnInit {
  isShowSideBar = false;


  constructor(private appService: AppserviceService, public ls:LinkNavigationService) {
  }

  ngOnInit() {
  }

  logout() {
    if (confirm("Are you sure you want to logout?")) this.appService.logout();
  }

}

