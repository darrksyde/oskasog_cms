import { Injectable } from '@angular/core';
import { Resolve, Router} from '@angular/router';
import { Observable, of, EMPTY }  from 'rxjs';
import { AppserviceService } from 'src/app/services/appservice.service';
import { Auth } from 'aws-amplify';

@Injectable()

export class DomainManagerResolver implements Resolve<any> {

    editPageData: any = {};

    constructor(private router: Router, private appService: AppserviceService) {
    }

    resolve(): Observable<any> | Promise<any> {
        return this.getData().catch(err=>{
          alert('Unable to retrieve the requested data');
        });

    }

    async getData() {
        try {

            return Auth.currentSession().then((async (v)=>{
                return this.appService.getRequest('/user-subdomain', v.getIdToken().getJwtToken()).toPromise().then(r=>{
                    if(r.status === true) {
                        return r.data;
                    }
                    else {
                        return EMPTY;
                    }
                }).catch(e=>{
                    this.appService.showAlert("Error", "Seems there is a problem with your internet connection, check and try again");
                    this.router.navigate(["/auth"]);
                })
            })).catch(e=>{
                this.router.navigate(['/auth']);
                return;
            })
        }
        catch(e) {
            alert("Error!" + e.message);
            return EMPTY;
        }

    }
}
