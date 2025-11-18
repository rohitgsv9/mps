import { Routes } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { FooterComponent } from './footer/footer.component';
import { GalleryComponent } from './gallery/gallery.component';
import { MisComponent } from './mis/mis.component';
import { ServicesComponent } from './services/services.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { LoginComponent } from './login/login.component';
import { AdminHomeComponent } from './admin/admin-home/admin-home.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    {path:'', component:HomeComponent},
    {path:'home', component:HomeComponent},
    {path:'header', component:HeaderComponent},
    {path:'footer', component:FooterComponent},
    {path:'contact', component:ContactComponent},
    {path:'about', component:AboutComponent},
    {path:'gallery', component:GalleryComponent},
    {path:'services', component:ServicesComponent},
    {path:'login', component:LoginComponent},
    {path:'mis', component:MisComponent},
    {path:'admin/adminHome', component:AdminHomeComponent, canActivate:[authGuard]},
    {path:'**', component:PageNotFoundComponent}
];
