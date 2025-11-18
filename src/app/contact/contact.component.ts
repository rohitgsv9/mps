import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-contact',
    imports: [ReactiveFormsModule, JsonPipe],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.css'
})
export class ContactComponent {

  testFormData:any;

  contactForm = new FormGroup({
    fullname: new FormControl('',[Validators.required, Validators.minLength(2)]),
    email: new FormControl('',[Validators.required, Validators.email]),
    subject: new FormControl('',[Validators.required, Validators.minLength(5)]),
    message: new FormControl('',[Validators.required]),
    IsSubscribed: new FormControl('',[])
  })

  submitContactForm(){
    this.testFormData = this.contactForm.value;
  }
}
