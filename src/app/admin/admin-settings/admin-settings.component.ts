import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface GeneralSettings {
  studioName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  website: string;
}

interface SocialSettings {
  instagram: string;
  facebook: string;
  youtube: string;
  whatsapp: string;
}

interface BusinessSettings {
  workingDays: string;
  openingTime: string;
  closingTime: string;
  currency: string;
  bookingEnabled: boolean;
}

interface NotificationSettings {
  newBooking: boolean;
  newQuery: boolean;
  newTestimonial: boolean;
  emailNotifications: boolean;
}
@Component({
  selector: 'app-admin-settings',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-settings.component.html',
  styleUrl: './admin-settings.component.css'
})
export class AdminSettingsComponent {

  activeSection = 'general';

  showSuccessMessage = false;


  // ============================================
  // GENERAL SETTINGS
  // ============================================

  generalSettings: GeneralSettings = {

    studioName: 'Rohit Photography',

    ownerName: 'Rohit Kumar',

    email: 'contact@rohitphotography.com',

    phone: '9876543210',

    address: 'New Delhi, India',

    website: 'https://rohitphotography.com'

  };


  // ============================================
  // SOCIAL SETTINGS
  // ============================================

  socialSettings: SocialSettings = {

    instagram: 'https://instagram.com/',

    facebook: 'https://facebook.com/',

    youtube: 'https://youtube.com/',

    whatsapp: 'https://wa.me/919876543210'

  };


  // ============================================
  // BUSINESS SETTINGS
  // ============================================

  businessSettings: BusinessSettings = {

    workingDays: 'Monday - Saturday',

    openingTime: '10:00',

    closingTime: '19:00',

    currency: 'INR',

    bookingEnabled: true

  };


  // ============================================
  // NOTIFICATION SETTINGS
  // ============================================

  notificationSettings: NotificationSettings = {

    newBooking: true,

    newQuery: true,

    newTestimonial: true,

    emailNotifications: true

  };


  // ============================================
  // NAVIGATION
  // ============================================

  selectSection(section: string): void {

    this.activeSection = section;

  }


  // ============================================
  // SAVE SETTINGS
  // ============================================

  saveSettings(): void {

    console.log(
      'General Settings:',
      this.generalSettings
    );

    console.log(
      'Social Settings:',
      this.socialSettings
    );

    console.log(
      'Business Settings:',
      this.businessSettings
    );

    console.log(
      'Notification Settings:',
      this.notificationSettings
    );


    this.showSuccessMessage = true;


    setTimeout(() => {

      this.showSuccessMessage = false;

    }, 3000);

  }


  // ============================================
  // RESET SETTINGS
  // ============================================

  resetSettings(): void {

    const confirmed = confirm(
      'Are you sure you want to reset your changes?'
    );

    if (!confirmed) {
      return;
    }


    this.generalSettings = {

      studioName: 'Rohit Photography',

      ownerName: 'Rohit Kumar',

      email: 'contact@rohitphotography.com',

      phone: '9876543210',

      address: 'New Delhi, India',

      website: 'https://rohitphotography.com'

    };


    this.socialSettings = {

      instagram: 'https://instagram.com/',

      facebook: 'https://facebook.com/',

      youtube: 'https://youtube.com/',

      whatsapp: 'https://wa.me/919876543210'

    };


    this.businessSettings = {

      workingDays: 'Monday - Saturday',

      openingTime: '10:00',

      closingTime: '19:00',

      currency: 'INR',

      bookingEnabled: true

    };


    this.notificationSettings = {

      newBooking: true,

      newQuery: true,

      newTestimonial: true,

      emailNotifications: true

    };

  }


  // ============================================
  // LOGOUT
  // ============================================

  logout(): void {

    const confirmed = confirm(
      'Are you sure you want to logout?'
    );

    if (!confirmed) {
      return;
    }

    console.log('Logout');

    // Later:
    // localStorage.removeItem('token');
    // this.router.navigate(['/login']);

  }

}
