import { Injectable, isDevMode } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import storage from "local-storage-fallback";
import { Router } from "@angular/router";
import { environment } from "../../environments/environment";
import { DialogService } from "../modules/dialog-module/dialog.service";
import { Auth } from 'aws-amplify';
import { AmplifyService } from "aws-amplify-angular";

@Injectable({
  providedIn: "root",
})
export class AppserviceService {

  private is_logged_in_user: boolean = false;

  toggleMenu = false;
  toggleSubMenu = false;
  toggleNavbarSearch = false;
  currentUser: any = null;

  user_links = [];

  isShowPadding = false;

  api_link = environment.apiURL;

  localeData: any = { currency_code: "&#8358;", country_code: "NG" };
  preferred_currency: any = "NGN";

  constructor(
    private httpClient: HttpClient,
    private router: Router,
    private dialogService: DialogService,
    private amplifyService: AmplifyService
  ) {

    if (storage.getItem("preferred_currency") !== null) {
      this.preferred_currency = storage.getItem("preferred_currency");
    } else {
      storage.setItem("preferred_currency", this.preferred_currency);
    }

    this.amplifyService.authStateChange$.subscribe(e=>{
      if(e.state === "signedIn") {
        this.is_logged_in_user = true;
      }
      else {
        this.is_logged_in_user = false;
      }
    })

    //determine the user's ip address and get their location
    if (storage.getItem("locale") === null) {
      this.httpClient
        .get<any>("https://api.ipify.org/?format=json")
        .toPromise()
        .then(
          (ip) => {
            this.getRequest("/getclientgeolocation?ip=" + ip.ip).subscribe(
              (resp) => {
                if (resp.status === true) {
                  storage.setItem("locale", JSON.stringify(resp.data));
                  this.localeData = resp.data;
                  if (resp.country_code === "NG") {
                    this.localeData.currency_code = "&#8358;";
                  } else {
                    this.localeData.currency_code = "$";
                    this.setPreferredCurrency("USD");
                  }
                }
              },
              (e) => {
                console.log(e);
              }
            );
          },
          (e) => {
            console.log(e);
          }
        );
    } else {
      const dt : any = storage.getItem("locale") !== null ? storage.getItem("locale") : "";
      this.localeData = JSON.parse(dt);
      if (this.localeData.country_code === "NG") {
        this.localeData.currency_code = "&#8358;";
      } else {
        this.localeData.currency_code = "$";
        this.setPreferredCurrency("USD");
      }
    }
  }

  setPreferredCurrency(currency_code : string) {
    this.preferred_currency = currency_code;
    storage.setItem("preferred_currency", this.preferred_currency);
  }




  async logout(force?: any, noredirect?: any) {
    if (force && force !== null) {
      if (!confirm("Are you sure you want to logout")) return;
    }

    try {
      //let resp = await this.getRequest("/signout").toPromise();
      let resp = {status: true}
      if (resp.status) {
        await Auth.signOut();
        //alert(this.TDUser.user);
        if (noredirect) return;
        if (window.location.hostname !== "localhost") {
          this.router.navigate(["/"]);
        } else {
          this.router.navigate(["/"]);
        }
      }
    } catch (err) {
      alert("Could not complete signout process" + err);
    }
  }

  postRequest(endpoint: string, data: any, token?: string) {
    if (!token) {
      return this.httpClient.post<any>(this.api_link + endpoint, data, {
        withCredentials: true,
      });
    } else {
      const httpOptions = {
        withCredentials: true,
        headers: new HttpHeaders({
          "x-cognito-auth": token,
        }),
      };
      return this.httpClient.post<any>(
        this.api_link + endpoint,
        data,
        httpOptions
      );
    }
  }

  getRequest(endpoint: string, token?: string) {
    if (!token) {
      return this.httpClient.get<any>(this.api_link + endpoint, {
        withCredentials: true,
      });
    } else {
      const httpOptions = {
        withCredentials: true,
        headers: new HttpHeaders({
          "x-cognito-auth": token,
        }),
      };
      return this.httpClient.get<any>(this.api_link + endpoint, httpOptions);
    }
  }

  async login(username: string, password: string) {
    try {
      const resp = await Auth.signIn(
        username,
        password
      );

      return true;
    } catch (e) {
      let msg =
        "You may have used an incorrect password. Click OK to reset Password OR Cancel to try again";
      if (e.code === "auth/wrong-password") {
        msg =
          "You may have used an incorrect password. Click OK to reset Password OR Cancel to try again";
        this.showConfirmDialog(
          "Login Error",
          msg,
          "OK",
          "Cancel"
        ).afterClosed.subscribe((resp) => {
          if (resp) {
            this.router.navigate(["/forgotpassword"]);
            return false;
          }
          return false;
        });
      } else if (e.code === "auth/network-request-failed") {
        msg =
          "Seems there is a problem with your internet connection, please check and try again";
        this.showAlert("Login Error", msg);
      } else if (e.code === "auth/user-not-found") {
        msg =
          "Sorry, the email provided is not a valid account on this platform, would you like to create a new account?";
        this.showConfirmDialog("Error", msg).afterClosed.subscribe((r) => {
          if (r) {
            this.router.navigate(["/register"]);
          }
        });
      }
    }
    return false;
  }



  async redirectUser() {
    if(this.is_logged_in_user) {
      this.router.navigate(['/auth/']);
      return;
    }

    this.router.navigate(['/']);
  }


  showConfirmDialog(
    title: string,
    msg: string,
    yes_label?: string,
    no_label?: string
  ) {
    let dt: any = { title: title, message: msg, confirm: true };
    if (yes_label) dt.yes_label = yes_label;
    if (no_label) dt.no_label = no_label;
    return this.dialogService.showDialog({ data: dt });
  }

  showAlert(title: string, msg: string, fn?: Function) {
    const ref = this.dialogService.showDialog({
      data: { title: title, message: msg },
    });
    if (fn) {
      ref.afterClosed.subscribe(async (res) => {
        fn();
      });
    }
  }

  downloadFile(endpoint: string, token?): Observable<Blob> {
    if (!token) {
      return this.httpClient.get<Blob>(this.api_link + endpoint, {
        withCredentials: true,
        responseType: "blob" as "json",
      });
    } else {
      const httpOptions = {
        withCredentials: true,
        responseType: "blob" as "json",
        headers: new HttpHeaders({
          Authorization: token,
        }),
      };
      return this.httpClient.get<Blob>(this.api_link + endpoint, httpOptions);
    }
  }

  getLocalAmount(amount: number) {
    if (this.localeData !== null) {
      if (this.preferred_currency === "NGN") {
        return (amount * 400).toFixed(2);
      }
    }
    return Number(amount).toFixed(2);
  }

  async isUserLoggedIn() {
    return Auth.currentAuthenticatedUser().then(v=> true).catch((e)=> false);
  }

  isLoggedIn() {
    return this.is_logged_in_user;
  }
}
