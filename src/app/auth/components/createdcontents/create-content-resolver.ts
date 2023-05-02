import { Injectable } from '@angular/core';
import {Resolve, Router} from '@angular/router';
import { AppserviceService } from 'src/app/services/appservice.service';
import { EMPTY } from 'rxjs/internal/observable/empty';
import { Observable } from 'rxjs/internal/Observable';
import { Auth } from 'aws-amplify';

@Injectable()

export class CreatedContentsResolver implements Resolve<any> {

    editPageData: any = {};

    constructor(private appService: AppserviceService, private router: Router) {
    }

    resolve(): Observable<any> | Promise<any> {
        return this.getData().catch(err=>{
          alert('Unable to retrieve the requested data');
        });
    }

    async getData() {
        try {
            //const id = (await this.appService.fireauth.currentUser).uid
            const token = (await Auth.currentSession()).getIdToken().getJwtToken()
            const resp = await this.appService.getRequest('/user-courses', token).toPromise();
            if(resp.status === true) {
              return resp;
            }
            else {
              return EMPTY;
            }
            /*return Auth.currentSession().then(async (v)=>{
              return this.appService.getRequest('/user-courses', v.getIdToken().getJwtToken()).subscribe(s=>{
                if(s.status === true) {
                  return s
                }
                else {return EMPTY;}
              })
            }).catch(e=>{
              this.router.navigate(['/auth']);
              return;
            })*/
            /*let cs = await this.db.collection<any>("courses").ref.where('author', '==', id).get();
            let courses = [];
            if(cs.docs.length !== 0) {
              for(let course of cs.docs) {
                courses.push({id: course.id, data: course.data()});
              }
              return {data: courses};
            }
            else {
              return EMPTY;
            }*/
        }
        catch(e) {
            alert("Error!" + e.message);
            return EMPTY;
        }

    }
}
