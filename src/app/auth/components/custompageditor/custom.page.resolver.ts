import { Injectable } from '@angular/core';
import {
  Router, Resolve} from '@angular/router';
import { AppserviceService } from 'src/app/services/appservice.service';
import { Observable } from 'rxjs/internal/Observable';

@Injectable()

export class CustomPageResolver implements Resolve<any> {

    editPageData: any = {};

    constructor(private appService: AppserviceService, private router: Router) {
    }

    resolve(): Observable<any> | Promise<any> {
        return this.getData().catch(err=>{
          alert('Unable to retrieve the requested data');
        });
        //return this.editPageData;
    }

    async getData() {
        try {
            const uid = null; //(await this.appService.fireauth.currentUser).uid;
            /*let resp = await this.db.collection("vdomain").ref.where('trainer', '==', uid).get();
            if(!resp.empty) {
                this.editPageData.trainerPage = {id: resp.docs[0].id, data: resp.docs[0].data()}
            }
            else {
                //throw error here
                alert("You must select your sudomain before editing page!");
                this.router.navigate(['/auth/domain-manager']);
                return null;
            }

            let cs = await this.db.collection<any>("courses").ref.where('author', '==', uid).get();
            let courses = [];
            for(let course of cs.docs) {
              courses.push({id: course.id, data: course.data()});
            }
            this.editPageData.courses = courses;

            let tUser = await this.db.collection("dbusers").doc(uid).ref.get()
            if(tUser.exists) {
                this.editPageData.trainer = tUser.data();
            }*/
            return this.editPageData;
        }
        catch(e) {
            alert("Error!" + e.message);
        }

    }
}
