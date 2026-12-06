import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { DashboardAdminComponent } from './pages/dashboard-admin/dashboard-admin.component';
import { LoginadminComponent } from './pages/loginadmin/loginadmin.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ListUsersComponent } from './pages/list-users/list-users.component';
import { ListSondageComponent } from './pages/list-sondage/list-sondage.component';
import { AjouterSondageComponent } from './pages/ajouter-sondage/ajouter-sondage.component';
import { DashbordUserComponent } from './pages/dashbord-user/dashbord-user.component';
import { Verify } from 'crypto';
import { VerifyMailComponent } from './components/verify-mail/verify-mail.component';
import { ForgetpasswordComponent } from './forgetpassword/forgetpassword.component';
import { ResetPasswordComponent } from './resetpassword/resetpassword.component';
import { CreateSondageUserComponent } from './pages/create-sondage-user/create-sondage-user.component';
import { SondagesListUserComponent } from './pages/sondages-list-user/sondages-list-user.component';
import { ProfileUserComponent } from './pages/profile-user/profile-user.component';
import { ListsondageUserComponent } from './pages/listsondage-user/listsondage-user.component';
import { SondageResultsUserComponent } from './pages/sondage-results-user/sondage-results-user.component';
import { MesSondageComponent } from './components/mes-sondage/mes-sondage.component';


export const routes: Routes = [
    { path: '', component: DashboardComponent},
    {path : 'dashbordadmin' , component:DashboardAdminComponent},
    {path : 'loginadmin' , component:LoginadminComponent},
    {path:'login',component:LoginComponent},
    {path:'signup',component:SignupComponent},
    {path : 'listusers' , component:ListUsersComponent},
    {path : 'listsondage' , component:ListSondageComponent},
    {path : 'listsondageNc' , component:ListsondageUserComponent},
    {path : 'ajoutersondage' ,component:AjouterSondageComponent },
    {path : 'dashborduser' , component:DashbordUserComponent},
    {path:"verify",component:VerifyMailComponent},
    {path:"forget_Password",component:ForgetpasswordComponent},
    { path:'resetpassword/:token', component: ResetPasswordComponent },
    {path : 'createsondage' , component:CreateSondageUserComponent},
    {path: 'sondagelist' , component:SondagesListUserComponent},
    {path : 'profileuser' , component:ProfileUserComponent},
    {path : 'results' , component:SondageResultsUserComponent},
{path : 'messondage' , component:MesSondageComponent}

];
