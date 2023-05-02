import { Component, OnInit } from "@angular/core";
import { Subscription } from "rxjs/internal/Subscription";
import { AppserviceService } from "src/app/services/appservice.service";
import { ActivatedRoute, Router } from "@angular/router";
import { timer } from "rxjs";
import { switchMap } from "rxjs/operators";
import storage from "local-storage-fallback";
//import { NotificationService } from "../notification.service";
import { Auth } from 'aws-amplify';

@Component({
  selector: "app-newlogin",
  templateUrl: "./newlogin.component.html",
  styleUrls: ["./newlogin.component.css"],
})
export class NewloginComponent implements OnInit {
  username: string;
  password: string;
  user: any;
  isOperationInProgress = false;
  isLoginSuccessful = false;
  loginEmail = "";
  redirecturl = null;
  provider = null;
  togglePwInputType = false;

  is_signup_successful = false;
  begin_social_login = false;

  truecaller_login_check: Subscription;
  isTruecallerOperationInProgress = false;
  polling_count = 0;
  truecaller_description = "...Please wait";

  isMobileDevice = false;
  is_error = false;
  error_message = null;

  constructor(
    public appService: AppserviceService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    /*this.auth
      .getRedirectResult()
      .then(async (result) => {
        if (result.user !== null) {
          this.isLoginSuccessful = true;
          if (result.additionalUserInfo.isNewUser === true) {
            const rff =
              storage.getItem("referrer") !== null
                ? storage.getItem("referrer")
                : null;
            this.is_signup_successful = true;
            this.isOperationInProgress = true;
            const resp = await this.appService
              .postRequest("/mb/createsocialuser", {
                uid: result.user.uid,
                referred_by: rff,
              })
              .toPromise();
            this.isOperationInProgress = false;
            this.isLoginSuccessful = false;
            return;
          } else {
            await this.completeSignIn();
          }
        } else {
          if (this.route.snapshot.queryParams.returnUrl) {
            //write it to the localstorage
            if (this.appService.isLoggedIn()) {
              this.appService.logout(null, true);
            }
            localStorage.setItem(
              "redirectUrl",
              this.route.snapshot.queryParams.returnUrl
            );
          } else {
            if (this.auth.currentUser !== null) {
              this.appService.redirectUser();
            }
          }
        }
      })
      .catch((error) => {
        this.isOperationInProgress = false;

        if (error.code === "auth/account-exists-with-different-credential") {
          this.appService.showAlert(
            "Message",
            "This facebook email is already associated with an account on Traindemy, please enter your password to proceed"
          );
        } else if (error.code === "auth/web-storage-unsupported") {
          this.appService.showAlert(
            "Error",
            "User has disabled third party cookies, please enable to use this feature"
          );
        } else {
          this.appService.showAlert("Error", error.message);
        }
      });*/
  }

  ngOnInit() {
    if (this.appService.isLoggedIn()) {
      this.appService.redirectUser();
    }

    this.route.queryParams.subscribe((params) => {
      if (params.redirect) {
        this.redirecturl = params.redirect;
      }
    });

    this.isMobileDevice = window.navigator.userAgent
      .toLowerCase()
      .includes("mobi");
  }
  async completeSignIn() {
    this.isOperationInProgress = true;
    const idtoken = null; //await (await this.auth.currentUser).getIdToken();
    const res = await this.appService
      .postRequest("/signin", { idtoken: idtoken })
      .toPromise();
    await Auth.signOut();
    /*await this.auth
      .signInWithCustomToken(res.data.token)
      .then((cred) => {});
    if (storage.getItem("referrer") !== null) storage.removeItem("referrer");
    this.isOperationInProgress = false;
    this.appService.redirectUser();*/
  }

  async FBLogin() {
    //this.provider = new firebase.default.auth.FacebookAuthProvider();
    //this.doSocialSocialLogin();
    
  }

  async GoogleLogin() {
    //this.provider = new firebase.default.auth.GoogleAuthProvider();
    //this.doSocialSocialLogin();
  }

  doSocialSocialLogin() {
    this.isOperationInProgress = true;
    this.begin_social_login = true;
    /*this.auth
      .signInWithRedirect(this.provider)
      .then(() => {
        this.isOperationInProgress = false;
      })
      .catch((e) => {
        this.begin_social_login = false;
        this.isOperationInProgress = false;
        if (e.code) {
          if (e.code === "auth/network-request-failed") {
            this.appService.showAlert(
              "Error",
              "Network error occured, please check you Internet connection and try again"
            );
          } else {
            console.log(e);
          }
        }
      });*/
  }

  async login() {
    // get the username and the password from here
    this.is_error = false;
    /*if (this.username != null && this.password != null) {
      this.isOperationInProgress = true;
      const resp = await this.appService.login(this.username, this.password);
      if (resp) {
        this.isLoginSuccessful = true;
        //this.notifService.pullData();
        this.redirectUser();
        this.isOperationInProgress = false;
      } else {
        this.isOperationInProgress = false;
      }
    } else {
      this.error_message = "Username and password cannot be empty!";
      this.is_error = true;
    }*/
    this.isOperationInProgress = true;
    Auth.signIn(this.username, this.password).then(u=>{
      this.isOperationInProgress = false;
      this.appService.redirectUser();
    }).catch(e=>{
      this.isOperationInProgress = false;
      console.log(e);
    })
  }



  truecallerlogin() {
    //check if the user has truecaller installed
    //window.location.href = 'truecallersdk://truesdk/web_verify?requestNonce="+this.getUniqueID()+"&partnerKey=MWSXIbfa398f1e5c244b2b9bfc77b33112b9f&partnerName=Traindemy&lang=English&title=register&skipOption=skip';

    //window.open('truecallersdk://truesdk/web_verify?requestNonce="'+this.getUniqueID()+'"&partnerKey=MWSXIbfa398f1e5c244b2b9bfc77b33112b9f&partnerName=Traindemy&lang=English&title=register&skipOption=skip', "", "toolbar=no");
    const reqID = this.getUniqueID();
    document.location.href =
      "truecallersdk://truesdk/web_verify?requestNonce=" +
      reqID +
      "&partnerKey=MWSXIbfa398f1e5c244b2b9bfc77b33112b9f&partnerName=Traindemy&lang=English&title=register&skipOption=skip";

    setTimeout(() => {
      if (document.hasFocus()) {
        // Truecaller app not present on the device and you redirect the user
        // to your alternate verification page
        this.appService.showAlert(
          "Message",
          "Sorry you do now has have truecaller app installed on your device, try using other sign in methods"
        );
      } else {
        // Truecaller app present on the device and the profile overlay opens
        // The user clicks on verify & you'll receive the user's access token to fetch the profile on your
        // callback URL - post which, you can refresh the session at your frontend and complete the user  verification
        this.isTruecallerOperationInProgress = true;
        this.truecaller_login_check = timer(0, 4000)
          .pipe(
            switchMap(() =>
              this.appService.postRequest("/callback/truecallerlogin", {
                requestID: reqID,
              })
            )
          )
          .subscribe((response) => {
            this.polling_count++;
            if (response.status === true) {
              //get the token and log the user in
              if (response.data) {
                const token = response.data.token;
                this.truecaller_description =
                  "...Verification Successful, Logging In";
                /*this.auth.signInWithCustomToken(token).then((u) => {
                  u.user.getIdTokenResult().then((idtoken) => {
                    this.appService
                      .postRequest("/signin", { idtoken: idtoken.token })
                      .toPromise();
                    this.appService.redirectUser();
                    this.truecaller_login_check.unsubscribe();
                    this.isTruecallerOperationInProgress = false;
                  });
                });*/
              } else {
                this.truecaller_login_check.unsubscribe();
                this.isTruecallerOperationInProgress = false;
              }
            } else {
              if (response.data || this.polling_count >= 5) {
                this.polling_count = 0;
                this.truecaller_login_check.unsubscribe();
                this.isTruecallerOperationInProgress = false;
              }
            }
          });
      }
    }, 600);

    //window.location.href = link;
  }

  getUniqueID(): string {
    //Math.random();
    //const alphs = ['b', 'a', 'D', 'd', 'c', 1, 5, 'F', 'h', 0, 3];
    const random = Math.random().toString().slice(2);
    return random;
  }
}
