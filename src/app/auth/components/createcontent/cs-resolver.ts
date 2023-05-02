import { Injectable } from '@angular/core';
import { Resolve, Router } from '@angular/router';
import { AppserviceService } from 'src/app/services/appservice.service';
import { EMPTY } from 'rxjs/internal/observable/empty';
import {Auth} from 'aws-amplify';

@Injectable({
  providedIn: 'root'
})
export class CreateContentResolver implements Resolve<any> {


  responseData: any = {};

  constructor(private appService: AppserviceService, private router: Router) {
  }

  resolve(route: import("@angular/router").ActivatedRouteSnapshot, state: import("@angular/router").RouterStateSnapshot) {
    if(route.paramMap.has('id')) {
      const course_id = route.paramMap.get('id');
      return this.getCourseInfo(course_id);
    }
    else {
      return EMPTY;
    }
  }

  async getCourseInfo(id) {
    try {
         const token = (await (Auth.currentSession())).getIdToken().getJwtToken();
         const resp = await this.appService.getRequest('/user-course?course_id='+id, token).toPromise();
         if(resp.status === true) {
           return {course_data: resp.data[0]};
         }
         else {
           this.router.navigate(['/auth'])
           return EMPTY;
         }
    }
    catch(e) {
      alert('Seems you are offline, check and try again! '+e);

      return EMPTY;
    }
  }


}
