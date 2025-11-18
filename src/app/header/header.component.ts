import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-header',
    imports: [RouterModule],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  userRole:any

  constructor() { }
  ngOnInit(): void {
    this.getRole();
  }
  getRole(){ debugger
    if (typeof window !== 'undefined') {
      // const data = localStorage.getItem('userRole');
      // if(data){
        // this.userRole = JSON.parse(data);
        // this.userRole = data;
      // }
    }
   
  }
  logout(){
    // if (typeof window !== 'undefined') {
    //   localStorage.clear();
    // } 
  }
}
