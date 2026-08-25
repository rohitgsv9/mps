import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { BookingService } from './booking.service';
import { Notification, NotificationService } from '../core/services/notification.service';
@Component({
    selector: 'app-services',
    imports: [ReactiveFormsModule],
    templateUrl: './services.component.html',
    styleUrl: './services.component.css'
})
export class ServicesComponent {
showBookingModal = false;
bookingSubmitted = false;
isSubmitting = false;

constructor (private fb: FormBuilder,
              private bookingService: BookingService,
            private notificationService: NotificationService){}

 bookingForm = this.fb.nonNullable.group({

  eventName: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required
    ]
  }),

  eventDate: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required
    ]
  }),

  albumImages: new FormControl(0, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.min(1)
    ]
  }),

  phoneNumber: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.pattern(/^[6-9]\d{9}$/)
    ]
  })

});


  // Open popup
  openBookingModal(): void {
    this.showBookingModal = true;
  }


  // Close popup
  closeBookingModal(): void {
    this.showBookingModal = false;
  }


  // Submit form
  submitBooking(): void {

  if (this.bookingForm.invalid) {
    this.bookingForm.markAllAsTouched();
    return;
  }

  this.isSubmitting = true;

  const formValue = this.bookingForm.getRawValue();

      // Convert date to ISO format
    const bookingData = {
      eventName: formValue.eventName,
      eventDate: new Date(formValue.eventDate).toISOString(),
      albumImages: formValue.albumImages,
      phoneNumber: formValue.phoneNumber
    };

    console.log('Booking Data:', bookingData);

  this.bookingService.submitBooking(bookingData).subscribe({

    next: (response) => {

       this.notificationService.showSuccess(
          'Your booking Query sent successful!');
      console.log('Success:', response);

      this.isSubmitting = false;
      this.bookingSubmitted = true;

      this.bookingForm.reset({
        eventName: '',
        eventDate: '',
        albumImages: 0,
        phoneNumber: ''
      });

      this.closeBookingModal();
    },

    error: (error) => {

      this.notificationService.showError(
      'There is some error Please check form Carefully!',)

      console.error('Error:', error);

      this.isSubmitting = false;
    }

  });
}
}