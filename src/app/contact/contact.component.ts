import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactQueryService } from '../services/contact-query.service';
import { NotificationService } from '../core/services/notification.service';

@Component({
    selector: 'app-contact',
    imports: [ReactiveFormsModule, JsonPipe],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.css'
})
export class ContactComponent {

 constructor(private fb: FormBuilder,
             private contactService : ContactQueryService,
             private notificationService : NotificationService){}
  testFormData:any;
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  contactForm = new FormGroup({
  fullname: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(2)
    ]
  }),

  email: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.email
    ]
  }),

  subject: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(5)
    ]
  }),

  message: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(10)
    ]
  }),

  isSubscribed: new FormControl(false, {
    nonNullable: true
  })
});

//    submitContactForm(): void { debugger

//     if (this.contactForm.invalid) {
//       this.contactForm.markAllAsTouched();
//       return;
//     }
//     const formData = this.contactForm.getRawValue();

//     this.contactService.submitContact(formData).subscribe({
//       next: (response) => {
//         console.log('API Success:', response);

//         this.contactForm.reset({
//           fullname: '',
//           email: '',
//           subject: '',
//           message: '',
//           isSubscribed: false
//         });
//       },

//       error: (error) => {
//         console.error('API Error:', error);
//       }
//     });
//   }
// }


  


  // submitContactForm(){
  //   this.testFormData = this.contactForm.value;
  // }



   onSubmit(): void {

    // Clear previous messages
    this.successMessage = '';
    this.errorMessage = '';

    // Validate form
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // Show loading state
    this.isLoading = true;

    // Get form values
    const contactData = this.contactForm.getRawValue();

    console.log('Contact Data:', contactData);

    // Call API
    this.contactService.submitContact(contactData).subscribe({

      next: (response) => {
        
        this.notificationService.showSuccess(
          'Contact created successfully!'
        );

        console.log('Contact API Success:', response);

        this.successMessage =
          'Your message has been sent successfully!';

  
          

        this.isLoading = false;

        // Reset form
        this.contactForm.reset({
          fullname: '',
          email: '',
          subject: '',
          message: '',
          isSubscribed: false
        });
      },

      error: (error) => {

        console.error('Contact API Error:', error);

        this.errorMessage =
          'Something went wrong. Please try again.';

        this.isLoading = false;
      }

    });
  }
}

