import { Component, inject, Input } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { NotificationService } from '../core/services/notification.service';

@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {
  
  constructor(private router:Router){}
  // loginForm = new FormGroup({
  //   email: new FormControl('',[Validators.required]),
  //   password: new FormControl('',[Validators.required])
  // })
 

  // login(){ debugger
  //   const adminEmail = 'admin';
  //   const adminPassword = 'admin123';
  //   if(this.loginForm.value.email === adminEmail && this.loginForm.value.password === adminPassword){
  //     localStorage.setItem('userRole','admin');
  //     this.router.navigate(['/admin']);
  //   }
  //   else{
  //     alert('Inavlid email or password');
  //   }
   
  // }


   private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService)

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  isLoading = false;

  onLogin(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const credentials = this.loginForm.getRawValue();

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.notificationService.showSuccess(
          'Login successful!'
        );
        console.log('Login successful:', response);
        this.router.navigate(['/admin']);
        this.isLoading = false;
      },

      error: (error) => {
         this.notificationService.showError(
      'Login Failed!',
    );
        console.error('Login failed:', error);

        this.isLoading = false;
      }
    });
  }


}
