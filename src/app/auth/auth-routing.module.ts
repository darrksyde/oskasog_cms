import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthdashboardComponent } from './components/authdashboard/authdashboard.component';
import { CreatecontentComponent } from './components/createcontent/createcontent.component';
import { CreateContentResolver } from './components/createcontent/cs-resolver';
import { CreatedContentsResolver } from './components/createdcontents/create-content-resolver';
import { CreatedcontentsComponent } from './components/createdcontents/createdcontents.component';
import { CustomPageResolver } from './components/custompageditor/custom.page.resolver';
import { CustompageditorComponent } from './components/custompageditor/custompageditor.component';
import { DashboardsummaryComponent } from './components/dashboardsummary/dashboardsummary.component';
import { DomainManagerResolver } from './components/domainmanager/domain-resolver';
import { DomainmanagerComponent } from './components/domainmanager/domainmanager.component';
import { MarketplaceComponent } from './components/marketplace/marketplace.component';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { StudentsdataComponent } from './components/studentsdata/studentsdata.component';

const routes: Routes = [
  {
    path: "",
    component: AuthdashboardComponent,
    children: [
      {
        path: "",
        component: DashboardsummaryComponent,
        data: {
          title: "Dashboard"
        }
      },
      {
        path: "domain-manager",
        component: DomainmanagerComponent,
        resolve: { uData: DomainManagerResolver },
        data: {
          title: "Manage Subdomains and Domains"
        }
      },
      {
        path: 'create-content',
        component: CreatecontentComponent,
        data: {
          title: "Create New Content"
        }
      },
      {
        path: "create-content/:id",
        component: CreatecontentComponent,
        resolve: {data: CreateContentResolver},
        data: {
          title: "Edit Content"
        }
      },
      {
        path: 'created-contents',
        component: CreatedcontentsComponent,
        resolve: {data: CreatedContentsResolver},
        data: {
          title: "All Contents"
        }
      },
      {
        path: 'students-data',
        component: StudentsdataComponent,
        data: {
          title: "Manage Students Data"
        }
      },
      {
        path: 'custom-page-editor',
        component: CustompageditorComponent,
        resolve: {uData: CustomPageResolver},
        data: {
          title: "Edit Custom Page"
        }
      },
      {
        path: 'marketplace',
        component: MarketplaceComponent,
        data: {
          title: "Training Course Marketplace"
        }
      },
      {
        path: '**',
        component: NotfoundComponent,
        data: {
          title: "Page Not Found!"
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [CreatedContentsResolver, CreateContentResolver, DomainManagerResolver, CustomPageResolver]
})
export class AuthRoutingModule { }
