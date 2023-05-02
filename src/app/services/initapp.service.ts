import { Injectable, Injector } from '@angular/core';
import Amplify, { Auth } from 'aws-amplify';
//import awsmobile from 'src/aws-exports';
//Amplify.configure(awsmobile);
const env_domain = (document.location.hostname === "localhost") ? "localhost" : "greenbii.com"
Amplify.configure({
  Auth: {

      // REQUIRED only for Federated Authentication - Amazon Cognito Identity Pool ID
      identityPoolId: 'us-east-1:5377e029-c87a-46e0-aed7-da13f4425045',

      // REQUIRED - Amazon Cognito Region
      region: 'us-east-1',

      // OPTIONAL - Amazon Cognito Federated Identity Pool Region 
      // Required only if it's different from Amazon Cognito Region
      identityPoolRegion: 'us-east-1',

      // OPTIONAL - Amazon Cognito User Pool ID
      userPoolId: 'us-east-1_F4VnRchAk',

      // OPTIONAL - Amazon Cognito Web Client ID (26-char alphanumeric string)
      userPoolWebClientId: '77t500mcrgi88lg5gthneeq9gd',

      // OPTIONAL - Enforce user authentication prior to accessing AWS resources or not
      mandatorySignIn: false,

      // OPTIONAL - Configuration for cookie storage
      // Note: if the secure flag is set to true, then the cookie transmission requires a secure protocol
      cookieStorage: {
      // REQUIRED - Cookie domain (only required if cookieStorage is provided)
          domain: env_domain,
      // OPTIONAL - Cookie path
          path: '/',
      // OPTIONAL - Cookie expiration in days
          expires: 365,
      // OPTIONAL - See: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie/SameSite
          sameSite: "lax",
      // OPTIONAL - Cookie secure flag
      // Either true or false, indicating if the cookie transmission requires a secure protocol (https).
          secure: true
      },

      Storage: {
        AWSS3: {
            bucket: 'gbstorage02503-dev', //REQUIRED -  Amazon S3 bucket name
            region: 'us-east-1', //OPTIONAL -  Amazon service region
        }
      },

      // OPTIONAL - customized storage object
      //storage: MyStorage,

      // OPTIONAL - Manually set the authentication flow type. Default is 'USER_SRP_AUTH'
      //authenticationFlowType: 'USER_PASSWORD_AUTH',

      // OPTIONAL - Manually set key value pairs that can be passed to Cognito Lambda Triggers
      clientMetadata: { myCustomKey: 'myCustomValue' },

       // OPTIONAL - Hosted UI configuration
       "oauth": {
        "domain": "greenbiifdaaf6ad-fdaaf6ad-dev.auth.us-east-1.amazoncognito.com",
        "scope": [
            "phone",
            "email",
            "openid",
            "profile",
            "aws.cognito.signin.user.admin"
        ],
        "redirectSignIn": "https://accounts.greenbii.com/signin-complete/",
        "redirectSignOut": "https://accounts.greenbii.com/",
        "responseType": "code"
      },
  }
});

@Injectable({
  providedIn: 'root'
})
export class InitappService {

  constructor() { }

  /*initializeApp(): Promise<any> {
    return new Promise(((resolve, reject) => {
        this.injector.get(AppserviceService).checkIsLogin()
            .toPromise()
            .then(res => {
                resolve();
            }).catch(err=>{
              console.log("Unable to complete operation "+err);
              resolve();
            })
    }))
  }*/

  initializeApp(): Promise<any> {
    return Auth.currentSession().then(v=> {
      console.log(v)
      return true;
    }).catch(e=>{
      console.log(e);
      return true;
    });
  }
}
