import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";
import { AppserviceService } from "src/app/services/appservice.service";
import { Router } from "@angular/router";
//import { NotificationService } from "../notification.service";

@Component({
  selector: "app-newheader",
  templateUrl: "./newheader.component.html",
  styleUrls: ["./newheader.component.css"],
})
export class NewheaderComponent implements OnInit {
  toggleNavbarSearch = false;
  navbarSearchInput = null;

  @ViewChild("searchElem") searchElement: ElementRef;

  qr: string = null;

  popular_categories = [
    "Art & Craft",
    "Agriculture",
    "Fashion",
    "Engineering",
    "Technology",
  ];

  public allNotifications = [];
  count: number = 0;

  constructor(
    public appService: AppserviceService,
    private router: Router
  ) {
    /*this.notificationService.getNotifications().subscribe((d: any) => {
      if(d.notifs) this.allNotifications = d.notifs;
      this.count = d.count;
    });*/
  }

  ngOnInit() {}

  newNotification() {
    if (this.count > 0) {
      return "#52ff2f";
    } else {
      return "";
    }
  }

  checkAgain() {
    /*this.notificationService.getNotifications().subscribe((d: any) => {
      this.allNotifications = d.notifs;
      this.count = d.count;
    });*/
  }

  search_category(cat: string) {
    this.qr = cat;
    this.search();
  }

  search() {
    try {
      if (!this.qr) return;
      if (this.qr === null || this.qr === "") return;
      this.appService.toggleNavbarSearch = false;

      this.router.navigate(["/search"], { queryParams: { q: this.qr } });
    } catch (e) {}
  }

  showSearchInput() {
    this.appService.toggleNavbarSearch = !this.appService.toggleNavbarSearch;

    if (this.appService.toggleNavbarSearch)
      this.searchElement.nativeElement.focus();
  }
}
