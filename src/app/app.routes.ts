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
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AdminBookingsComponent } from './admin/admin-bookings/admin-bookings.component';
import { AdminGalleryComponent } from './admin/admin-gallery/admin-gallery.component';
import { AdminServicesComponent } from './admin/admin-services/admin-services.component';
import { AdminQueriesComponent } from './admin/admin-queries/admin-queries.component';
import { AdminTestimonialsComponent } from './admin/admin-testimonials/admin-testimonials.component';
import { AdminSettingsComponent } from './admin/admin-settings/admin-settings.component';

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
    // {path:'admin/adminHome', component:AdminHomeComponent, canActivate:[authGuard]},

        {
  path: 'admin',
  component: AdminHomeComponent,
  canActivate: [authGuard],
  children: [

    {
      path: '',
      loadComponent: () =>
        import('./admin/dashboard/dashboard.component')
          .then(m => m.DashboardComponent)
    },
    {
      path: 'bookings',
      loadComponent: () =>
        import('./admin/admin-bookings/admin-bookings.component')
          .then(m => m.AdminBookingsComponent)
    },

    {
      path: 'gallery',
      loadComponent: () =>
        import('./admin/admin-gallery/admin-gallery.component')
          .then(m => m.AdminGalleryComponent)
    },

    {
      path: 'services',
      loadComponent: () =>
        import('./admin/admin-services/admin-services.component')
          .then(m => m.AdminServicesComponent)
    },

    {
      path: 'queries',
     loadComponent: () =>
        import('./admin/admin-queries/admin-queries.component')
          .then(m => m.AdminQueriesComponent)
    },

    {
      path: 'testimonials',
      loadComponent: () =>
        import('./admin/admin-testimonials/admin-testimonials.component')
          .then(m => m.AdminTestimonialsComponent)
    },

    {
      path: 'settings',
      loadComponent: () =>
        import('./admin/admin-settings/admin-settings.component')
          .then(m => m.AdminSettingsComponent)
    }

    

  ],
},
    {path:'**', component:PageNotFoundComponent}
];
