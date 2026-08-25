import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomPipe } from '../custom.pipe';
import { HighLightDirective } from '../high-light.directive';
import { UserService } from '../user.service';
import { response } from 'express';

@Component({
    selector: 'app-mis',
    imports: [ReactiveFormsModule, JsonPipe, CustomPipe, HighLightDirective],
    templateUrl: './mis.component.html',
    styleUrl: './mis.component.css'
})
export class MisComponent {

  title:string='hello rohit';
  userData:any;
  responseData:any;
  payload = {name:'', email:'', password:''}

  constructor(private userService: UserService){}
  userForm = new FormGroup({
    name: new FormControl('',[Validators.required]),
    email: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])
  });

  submitData(){
    this.userData= this.userForm.value;
    this.userService.postData(this.payload).subscribe(
      data =>{this.responseData = data}
      
      // (next): (response) => {
      //   this.responseData = response;
      // },
      // (error): (error) => {
      //   console.log('error', error)
      // }
    );
  }

rForm = new FormGroup({
  userName: new FormControl('',[Validators.required]),
  password: new FormControl('',[Validators.required])
})
  sendFromData(){
    this.userService.postData(this.payload).subscribe(
      data => this.responseData =data
    )
  }

}
