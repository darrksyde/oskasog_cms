import { Component, OnInit } from '@angular/core';
import { AppserviceService } from 'src/app/services/appservice.service';

@Component({
  selector: 'app-marketplace',
  templateUrl: './marketplace.component.html',
  styleUrls: ['./marketplace.component.css']
})
export class MarketplaceComponent implements OnInit {

  courses = [];

  constructor(public appService: AppserviceService) { }

  ngOnInit(): void {
    this.courses = [
      {id: 1, title: "Introduction to Computer Science", instructor: "Aniwura Tijani", amount: 20},
      {id: 2, title: "Advance Digital Marketing Skills", instructor: "Uyi Edigin", amount: 15},
      {id: 3, title: "Self Aware Systems Development", instructor: "Aniwura Tijani", amount: 18},
      {id: 4, title: "Time Manage & Personal Development", instructor: "Uyi Edigin", amount: 15}
    ]
  }

}
