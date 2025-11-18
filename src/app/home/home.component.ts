import { Component, OnInit, NgZone, PLATFORM_ID, Inject,Directive, HostListener } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import AOS from 'aos';
import { UserService } from '../user.service';
import { AboutComponent } from "../about/about.component";
import { ContactComponent } from '../contact/contact.component';
import { ServicesComponent } from '../services/services.component';
import { RouterModule } from '@angular/router';
import { GalleryComponent } from "../gallery/gallery.component";

@Component({
    selector: 'app-home',
    imports: [AboutComponent, ContactComponent, RouterModule, ServicesComponent, GalleryComponent],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  myImagePath:string = '/src/assets/images/about.JPG'
  constructor(
    private userService: UserService,
    private ngZone: NgZone,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: any
  ) {}

  ngOnInit(): void {
    //AOS code
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        this.document.addEventListener('DOMContentLoaded', () => {
          AOS.init({ once: true, duration: 1000 });
          AOS.refresh();
        });
      });
    }
  }

  showButton = false; // Controls button visibility

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.showButton = window.scrollY > 300; // Show button after 300px scroll
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
