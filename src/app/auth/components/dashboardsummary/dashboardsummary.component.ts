import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboardsummary',
  templateUrl: './dashboardsummary.component.html',
  styleUrls: ['./dashboardsummary.component.css']
})
export class DashboardsummaryComponent implements OnInit {

  summary = {
    total_students: 0,
    total_revenue: 0,
    total_courses: 0,
    total_page_views: 0
  }

  constructor() { }

  ngOnInit(): void {
  }

}
