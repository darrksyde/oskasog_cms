import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { NewloginComponent } from './components/newlogin/newlogin.component';

const routes: Routes = [
  {
    path: "",
    component: NewloginComponent
  },
  {
    path: 'auth',
    loadChildren: ()=> import('src/app/auth/auth.module').then(a => a.AuthModule),
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [AuthGuard]
})
export class AppRoutingModule { }
