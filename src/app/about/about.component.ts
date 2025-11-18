import { Component } from '@angular/core';
import { NgForm } from '@angular/forms'
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-about',
    imports: [FormsModule],
    templateUrl: './about.component.html',
    styleUrl: './about.component.css'
})
export class AboutComponent {

  postData(data:NgForm){
    console.log(data)
  }
}
