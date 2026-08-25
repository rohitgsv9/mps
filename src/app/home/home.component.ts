import { Component, OnInit, NgZone, PLATFORM_ID, Inject,Directive, HostListener } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import AOS from 'aos';
import { UserService } from '../user.service';
// import { AboutComponent } from "../about/about.component";
// import { ContactComponent } from '../contact/contact.component';
import { ServicesComponent } from '../services/services.component';
import { RouterModule } from '@angular/router';
import { GalleryComponent } from "../gallery/gallery.component";

interface GalleryImage {
  imageUrl: string;
  title: string;
  category: string;
}

interface Service {
  icon: string;
  title: string;
  description: string;
  link: string;
}

interface Testimonial {
  name: string;
  role: string;
  review: string;
  rating: number;
  imageUrl: string;
}

@Component({
    selector: 'app-home',
    imports: [RouterModule, ServicesComponent, GalleryComponent],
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
//new


heroTitle = 'Your story deserves to be remembered.';

  heroDescription =
    'Authentic photography for weddings, celebrations and the beautiful moments in between.';


  // ==========================================
  // STATS
  // ==========================================

  stats = [

    {
      number: '8+',
      label: 'Years Experience'
    },

    {
      number: '500+',
      label: 'Events Captured'
    },

    {
      number: '350+',
      label: 'Happy Couples'
    },

    {
      number: '25+',
      label: 'Awards & Features'
    }

  ];


  // ==========================================
  // FEATURED GALLERY
  // ==========================================

  featuredGallery: GalleryImage[] = [

    {
      imageUrl:
        'https://images.unsplash.com/photo-1519741497674-611481863552',
      title: 'Forever Begins',
      category: 'Wedding'
    },

    {
      imageUrl:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486',
      title: 'Just The Two Of Us',
      category: 'Pre Wedding'
    },

    {
      imageUrl:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc',
      title: 'Golden Hour',
      category: 'Couple'
    },

    {
      imageUrl:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed',
      title: 'The Big Day',
      category: 'Wedding'
    },

    {
      imageUrl:
        'https://images.unsplash.com/photo-1507504031003-b417219a0fde',
      title: 'Together',
      category: 'Pre Wedding'
    },

    // {
    //   imageUrl:
    //     'https://images.unsplash.com/photo-1606800052052-a08af7148866',
    //   title: 'A Moment To Remember',
    //   category: 'Wedding'
    // }

  ];


  // ==========================================
  // SERVICES
  // ==========================================

  services: Service[] = [

    {
      icon: 'bi-heart',
      title: 'Wedding Photography',
      description:
        'Beautifully documenting every emotion, detail and unforgettable moment of your special day.',
      link: '/services'
    },

    {
      icon: 'bi-camera',
      title: 'Pre-Wedding',
      description:
        'Romantic and natural photographs that tell the story of your connection before the big day.',
      link: '/services'
    },

    {
      icon: 'bi-person',
      title: 'Portrait Photography',
      description:
        'Timeless portraits created to capture your personality, confidence and individuality.',
      link: '/services'
    }

  ];


  // ==========================================
  // TESTIMONIALS
  // ==========================================

  testimonials: Testimonial[] = [

    {
      name: 'Rahul & Priya',
      role: 'Wedding Couple',
      review:
        'We had an amazing experience with the photography team. Every moment of our wedding was beautifully captured. The photos are absolutely stunning!',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486'
    },

    {
      name: 'Amit & Sneha',
      role: 'Pre-Wedding Couple',
      review:
        'Our pre-wedding shoot was wonderful. The photographer made us feel comfortable and the final pictures exceeded our expectations.',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1507504031003-b417219a0fde'
    },

    {
      name: 'Neha Sharma',
      role: 'Birthday Event',
      review:
        'Professional team, beautiful photographs and wonderful service. They captured every important moment perfectly.',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d'
    }

  ];


  // ==========================================
  // WHY CHOOSE US
  // ==========================================

  reasons = [

    {
      icon: 'bi-heart',
      title: 'Emotion First',
      description:
        'We capture real emotions rather than forcing perfect poses.'
    },

    {
      icon: 'bi-eye',
      title: 'Attention To Detail',
      description:
        'Every little detail matters when creating your visual story.'
    },

    {
      icon: 'bi-stars',
      title: 'Creative Approach',
      description:
        'We combine natural moments with a timeless artistic style.'
    },

    {
      icon: 'bi-people',
      title: 'Personal Connection',
      description:
        'We make you comfortable so your photographs feel genuinely you.'
    }

  ];

}