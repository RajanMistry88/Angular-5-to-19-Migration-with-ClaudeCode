import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from '../guards/auth.guard';
// Component imports
import { InformationComponent } from '../pages/Information/Information.component';
import { ContactComponent } from '../pages/Contact/Contact.component';
import { AboutComponent } from '../pages/About/About.component';
import { DocsComponent } from '../pages/Docs/Docs.component';
import { DesignComponent } from '../pages/Design/Design.component';
import { HomeComponent } from '../pages/Home/Home.component';
import { RegistrationComponent } from '../pages/Registration/Registration.component';
import { LoginComponent } from '../pages/Login/Login.component';
import { ForgotPasswordComponent } from '../pages/ForgotPassword/ForgotPassword.component';
import { ProfileActivationComponent } from '../pages/ProfileActivation/ProfileActivation.component';
import { ProfileComponent } from '../pages/Profile/Profile.component';
import { ChangePasswordComponent } from '../pages/ChangePassword/ChangePassword.component';
import { NewPasswordComponent } from '../pages/NewPassword/NewPassword.component';
import { AccountComponent } from '../pages/Account/Account.component';

export const routes: Routes = [
  // Public routes
  { path: 'information', component: InformationComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registration', component: RegistrationComponent },
  { path: 'forgotpassword', component: ForgotPasswordComponent },
  { path: 'newpassword/:id', component: NewPasswordComponent },
  { path: 'activeprofile', component: ProfileActivationComponent },
  // Protected routes — require login
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'about', component: AboutComponent, canActivate: [authGuard] },
  { path: 'contact', component: ContactComponent, canActivate: [authGuard] },
  { path: 'docs', component: DocsComponent, canActivate: [authGuard] },
  { path: 'designing', component: DesignComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'changepassword', component: ChangePasswordComponent, canActivate: [authGuard] },
  { path: 'account', component: AccountComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'information', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class RoutingManagerModule {}
