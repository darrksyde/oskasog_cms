import { HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NewloginComponent } from './components/newlogin/newlogin.component';
import { NewheaderComponent } from './components/newheader/newheader.component';
import { NewfooterComponent } from './components/newfooter/newfooter.component';
import { DialogComponent1 } from './modules/dialog-module/dialog/dialog.component';
import { InitappService } from './services/initapp.service';
import { AmplifyService } from 'aws-amplify-angular';

/*var firebaseConfig = {
  apiKey: "AIzaSyBchvUfiTXVEHSY-Yi5-itMWeu6jFjcR9M",
  authDomain: "traindemymain.firebaseapp.com",
  databaseURL: "https://traindemymain.firebaseio.com",
  projectId: "traindemymain",
  storageBucket: "traindemymain.appspot.com",
  messagingSenderId: "160393848448",
  appId: "1:160393848448:web:54ce8c42daf11e35",
};*/

export function app_init(appService: InitappService) {
  return () => appService.initializeApp();
}

@NgModule({
  declarations: [
    AppComponent,
    NewloginComponent,
    NewheaderComponent,
    NewfooterComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule,
    ReactiveFormsModule,
  ],
  providers: [
    AmplifyService,
    InitappService,
    {
      provide: APP_INITIALIZER,
      useFactory: app_init,
      deps: [InitappService],
      multi: true,
    }
  ],
  bootstrap: [AppComponent],
  entryComponents: [DialogComponent1]
})
export class AppModule { }
