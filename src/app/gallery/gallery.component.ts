import { Component, OnInit } from '@angular/core';
import { UserService } from '../user.service';

@Component({
    selector: 'app-gallery',
    imports: [],
    templateUrl: './gallery.component.html',
    styleUrl: './gallery.component.css'
})
export class GalleryComponent implements OnInit {

  images: any[]=[];

  constructor(private userService: UserService){}

  ngOnInit(): void {
    this.userService.getImages().subscribe(data =>{
      this.images = data;
    })
  }

}
