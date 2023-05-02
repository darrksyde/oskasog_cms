import { Component, OnInit } from '@angular/core';
import { AppserviceService } from 'src/app/services/appservice.service';

@Component({
  selector: 'app-newfooter',
  templateUrl: './newfooter.component.html',
  styleUrls: ['./newfooter.component.css']
})
export class NewfooterComponent implements OnInit {
  authService: AppserviceService;
  loginStatus: boolean = false;

  email: string = null;

  is_operation_in_progress: boolean = false;

  constructor(public appService: AppserviceService) { }

  ngOnInit() {
    this.authService = this.appService;
    this.loginStatus = this.appService.isLoggedIn();
  }

  async subscribeToNewsLetter() {
    if(this.email !== null && this.email.trim() !== "") {
      //subscribe the user to our mailing list
      try {
        this.is_operation_in_progress = true;
        const resp = await this.appService.postRequest('/subscribe-to-mailing-list', {email: this.email}).toPromise();
        if(resp.status === true) {
          this.appService.showAlert("Congratulations", "Thank you for your interest in our newsletter, you have been successfully subscribed to our mailing list!", ()=>{
            this.email = null;
          });
        }
        else {
          this.appService.showAlert("Error", resp.msg);
        }
        this.is_operation_in_progress = false;
      }
      catch(e) {
        this.appService.showAlert("Error", e.toString());
        this.is_operation_in_progress = false;
      }

    }
  }

}
