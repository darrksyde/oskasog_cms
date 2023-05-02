import { Component, OnInit } from '@angular/core';
import { pageSettings } from 'src/app/models/page-settings';
//import { LinkNavigationService } from '../navlink.service';
import { ActivatedRoute } from '@angular/router';
import { AppserviceService } from 'src/app/services/appservice.service';
import { ModaldialogService } from 'src/app/modules/customdialog/modaldialog.service';
import { LinkNavigationService } from '../../navlink.service';
import { Auth, Storage } from 'aws-amplify';

//import { CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';
import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity'
import { S3Client, PutObjectCommand, ListObjectsCommand, DeleteObjectCommand, DeleteObjectsCommand } from "@aws-sdk/client-s3";
import { CognitoIdentity, CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';


@Component({
  selector: 'app-domainmanager',
  templateUrl: './domainmanager.component.html',
  styleUrls: ['./domainmanager.component.css']
})
export class DomainmanagerComponent implements OnInit {
  //customdomain: string;
  isValid: boolean = false;
  isValidated: boolean = false;
  trainerPage: any = null;
  dataResponse: any;
  currentDocument: any;
  restricted_domains = ['demo', 'workshop', 'api', 'www', 'demos', 'franchise', 'onboarding', 'app', 'testx'];
  isOperationInProgress: boolean = false;
  custom_domain: string = null;
  current_subdomain: string | null = null;
  is_domain_search_in_progress: boolean = false;
  is_domain_search_complete: boolean = false;
  is_custom_domain_available = false;
  custom_domains = [];
  loading: boolean = false;
  domain_reg_in_progress: boolean = false;

  constructor(private appService: AppserviceService, private dService: ModaldialogService, private routes: ActivatedRoute, private ls:LinkNavigationService) { }

  ngOnInit() {
    //check if this trainer has
    const respData: any = this.routes.snapshot.data;
    //console.log(respData.uData);
    if(respData.uData[0]) {
      this.trainerPage = respData.uData[0];
      this.isValid = this.isValidated = true;
      this.current_subdomain = respData.uData[0].subdomain;
    }

    this.getCustomDomains();

    /*     this.authService.getRequestWithAuthorization('/vdomain/trainer').subscribe(response => {
          if (response['status']) {
            this.trainerPage = response['data'];
            this.isValid = this.isValidated = true;
          }
        },
          (err) => {
            alert("Error Occured, Could not reach server at the moment");
          }); */
  }

  checkInput() {
  }

  async registerDomain() {
    if(this.is_custom_domain_available) {
      this.domain_reg_in_progress = true;
      const d = this.custom_domain.split(".")[0].toLowerCase() === "www" ? this.custom_domain.substr(4) : this.custom_domain;
      const token = (await Auth.currentSession()).getIdToken().getJwtToken();  //await (await this.appService.fireauth.currentUser).getIdToken();
      this.appService.postRequest('/user-subdomain', {subdomain: d}, token).subscribe(res=>{
        this.domain_reg_in_progress = false;
        if(res.status === true) {
          this.appService.showAlert("Success", res.msg);
          this.is_custom_domain_available = false;
          this.is_domain_search_complete = false;
          this.closeDialog('modal3');
          this.custom_domain = null;
          this.getCustomDomains();
        }
        else {
          this.appService.showAlert("Error", res.msg);
        }
      }, e=>{
        this.domain_reg_in_progress = false;
        console.log(e);
      })
    }
  }

  async getCustomDomains(){
    this.loading = true;
    const token = "asdfgh"; //await (await this.appService.fireauth.currentUser).getIdToken();
    this.appService.getRequest('/pv/trainer-domains', token).subscribe(res=>{
      this.loading = false;
      if(res.status === true) {
        this.custom_domains = res.data;
      }
    }, e=>{
      console.log(e);
      this.loading = false;
      setTimeout(()=>{ this.getCustomDomains(); }, 5000)
    })
  }

  checkDomain() {
    //check and make sure it is not a restricted domain
    if ((this.current_subdomain !== null) && (this.current_subdomain !== "")) {
      let present_domain = this.current_subdomain.toLowerCase();
      if (!this.restricted_domains.includes(present_domain)) {
        //check regular expression and make sure the domain name follows the specific reg_
        let letters = /^[A-Za-z]+$/;
        if (!present_domain.match(letters)) {
          alert("You have an invalid letter in character in your entry, only letters allows");
          return;
        }

        //check and make sure that the string is longer than at least three characters
        if (present_domain.length < 3) {
          alert("Entry too short, please enter at least three(3) characters");
          return;
        }
        this.isOperationInProgress = true;
        //const token = (await Auth.currentSession()).getIdToken().getJwtToken();
        Auth.currentSession().then(v=>{
          //v.getIdToken().getJwtToken()
          this.appService.postRequest('/user-subdomain', {subdomain: this.current_subdomain},  v.getIdToken().getJwtToken()).subscribe(s=>{
            if(s.status === true) {
              this.isValid = this.isValidated = true;
            }
          })
        })
        /*this.db.collection("vdomain").ref.where('trainer', '==', this.user.uid).get().then((resp) => {
          if (!resp.empty) {
            this.isValid = false;
            this.isValidated = true;
          }
          else {
            this.db.collection("vdomain").ref.where('domain', '==', present_domain).get().then((respo) => {
              if (respo.empty) {
                //create the new domain
                this.db.collection("vdomain").add({
                  domain: present_domain,
                  title: null,
                  subtitle: null,
                  intro_video: {file: null, url: null},
                  bg_image: { file: null, url: null },
                  logo: { file: null, url: null },
                  trainer: this.user.uid
                }).then((resp) => {
                  this.trainerPage.domain = present_domain;
                  this.isValid = this.isValidated = true;
                })
              }
              else {
                alert("This domain name is already in use by another user account, hence not Available");
              }
            });
          }
          this.isOperationInProgress = false;
        });*/
      }
      else {
        alert("This domain is not available, please choose another")
      }
    }
    else {
      alert("Please enter a valid domain to continue");
    }

  }

  async checkDomainAvailability(){
    if(this.custom_domain === null || this.custom_domain.trim() === "") {
      this.appService.showAlert("Error", "You have an invalid character in your domain name");
      return;
    }

    const d = this.custom_domain.split(".")[0].toLowerCase() === "www" ? this.custom_domain.substr(4) : this.custom_domain;

    this.is_domain_search_in_progress = true;
    this.is_domain_search_complete = false;
    const token = "asdfgh"; //await (await this.appService.fireauth.currentUser).getIdToken();
    this.appService.getRequest('/pv/checkdomainavailability?domain='+d, token).subscribe(response=>{
      this.is_domain_search_in_progress = false;
      if(response.status && response.status === true){
        this.is_custom_domain_available = (response.data.Availability === "AVAILABLE");
        this.is_domain_search_complete = true;
      }
      else {
        this.appService.showAlert("Error", response.msg);
      }
    }, e=>{

    })
    
  }

  changeSubdomain() {
    this.dService.open("modal2");
  }

  beginRegistration() {
    this.dService.open("modal3");
  }

  closeDialog(id: string) {
    this.dService.close(id);
  }

  async uploadFile() {
    // Set the AWS Region
    /*const REGION = "us-east-1"; //REGION
    //const token = (await Auth.currentSession()).getIdToken().getJwtToken();
    
    /*const lg = {
      "cognito-idp.us-east-1.amazonaws.com/us-east-1_F4VnRchAk":token
    }*/

    // Initialize the Amazon Cognito credentials provider
    /*const s3 = new S3Client({
      region: REGION,
      credentials: fromCognitoIdentityPool({
        identityPoolId: "us-east-1:5377e029-c87a-46e0-aed7-da13f4425045",
        client: new CognitoIdentityClient({region: REGION})
      })
    });

    try {
    const albumBucketName = "gbstorage02503-dev"; //BUCKET_NAME
    const albumName = "teedon";
    var albumKey = encodeURIComponent(albumName);
    const key = albumKey + "/";
    const params = { Bucket: albumBucketName, Key: key };
    const data = await s3.send(new PutObjectCommand(params), {
      
    });
    alert("Successfully created album.");
    }
    catch(e){
      console.log(e);
    }*/
    try {
      const result = await Storage.put('test.txt', 'Private Content', {
        contentType: 'text/plain'
      });
    }
    catch(e) {
      console.log(e);
    }
  }

}

