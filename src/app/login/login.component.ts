import { Component, Input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {
  
  constructor(private router:Router){}
  loginForm = new FormGroup({
    email: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])
  })
 

  login(){ debugger
    const adminEmail = 'admin';
    const adminPassword = 'admin123';
    if(this.loginForm.value.email === adminEmail && this.loginForm.value.password === adminPassword){
      localStorage.setItem('userRole','admin');
      this.router.navigate(['/admin/adminHome']);
    }
    else{
      alert('Inavlid email or password');
    }
   
  }
}
