import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { DomainmanagerComponent } from './components/domainmanager/domainmanager.component';
import { CreatecontentComponent } from './components/createcontent/createcontent.component';
import { AuthdashboardComponent } from './components/authdashboard/authdashboard.component';
import { DashboardsummaryComponent } from './components/dashboardsummary/dashboardsummary.component';
import { CreatedcontentsComponent } from './components/createdcontents/createdcontents.component';
import { DialogModuleModule } from '../modules/dialog-module/dialog-module.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomdialogModule } from '../modules/customdialog/customdialog.module';
import { PlyrModule } from 'ngx-plyr';
import { UtilitiesModule } from '../modules/utilities/utilities.module';
import { DndModule } from 'ngx-drag-drop';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { StudentsdataComponent } from './components/studentsdata/studentsdata.component';
import { ExcelService } from '../services/excel.service';
import { CustompageditorComponent } from './components/custompageditor/custompageditor.component';
import { MarketplaceComponent } from './components/marketplace/marketplace.component';



@NgModule({
  declarations: [
    DomainmanagerComponent,
    CreatecontentComponent,
    AuthdashboardComponent,
    DashboardsummaryComponent,
    CreatedcontentsComponent,
    NotfoundComponent,
    StudentsdataComponent,
    CustompageditorComponent,
    MarketplaceComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AuthRoutingModule,
    DialogModuleModule,
    CustomdialogModule,
    PlyrModule,
    UtilitiesModule,
    DndModule
  ],
  providers: [ExcelService]
})
export class AuthModule { }
