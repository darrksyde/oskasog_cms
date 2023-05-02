import { Injectable, OnInit } from '@angular/core';
import { Router } from '@angular/router';

//export class getAuthToken {
//return
//}

@Injectable({
  providedIn: 'root'
})
export class LinkNavigationService implements OnInit {

  ngOnInit(): void {
    throw new Error("Method not implemented.");
  }

  toggleMenu = false;

    active = true;

    links = [
        { title: "Dashboard", path: "/", icon: "fa fa-dashboard", isActive: false, id: "step1" }, 
        { title: "Domain Manager", path: "/domain-manager", icon: "fa fa-link", isActive: false, id: "step1" },
        { title: "Customize Page", path: "/custom-page-editor", icon: "fa fa-edit", isActive: false, id: "step2" },
        { title: "Create Content", path: "/create-content", icon: "fa fa-book", isActive: false, id: "step3" },
        { title: "All Contents", path: "/created-contents", icon: "fa fa-folder", isActive: false, id: "step4" },
        { title: "Course Marketplace", path: "/marketplace", icon: "fa fa-table", isActive: false, id: "step5" },
        { title: "My Users", path: "/students-data", icon: "fa fa-users", isActive: false, id: "step6" },
        { title: "Settings", path: "/accountsettings", icon: "fa fa-cogs", isActive: false, id: "step8" },
        { title: "API", path: "/api", icon: "fa fa-code", isActive: false, id: "step1" },
      ];

  constructor(private router: Router) { }

  setActiveLink(id: string) {

      for (let i = 0; i < this.links.length; i++) {
        if (this.links[i].id == id) {
          this.links[i].isActive = true;
        }
        else {
          this.links[i].isActive = false;
        }
      }

  }

  navigateRoute(index: any) {
    for (let i = 0; i < this.links.length; i++) {
        if (i == index) {
          this.links[i].isActive = true;
        }
        else {
          this.links[i].isActive = false;
        }
    }
    let r = this.links[index].path;
    this.router.navigate([r]);
  }

  navigate(route: string) {
    this.router.navigate([route]);
  }


}
