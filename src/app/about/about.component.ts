import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms'
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-about',
    imports: [FormsModule, CommonModule],
    templateUrl: './about.component.html',
    styleUrl: './about.component.css'
})
export class AboutComponent {

  postData(data:NgForm){
    console.log(data)
  }
 stats = [
    {
      number: '8+',
      label: 'Years Experience'
    },
    {
      number: '500+',
      label: 'Events Captured'
    },
    {
      number: '350+',
      label: 'Happy Couples'
    },
    {
      number: '25+',
      label: 'Awards & Features'
    }
  ];


  services = [
    {
      icon: 'bi-heart',
      title: 'Wedding Photography',
      description:
        'Capturing every emotional and unforgettable moment of your special day.'
    },
    {
      icon: 'bi-camera',
      title: 'Pre-Wedding',
      description:
        'Beautifully crafted stories that reflect your connection and personality.'
    },
    {
      icon: 'bi-stars',
      title: 'Portrait Photography',
      description:
        'Timeless portraits that capture your personality, confidence and character.'
    }
  ];


  values = [
    {
      icon: 'bi-heart',
      title: 'Emotion First',
      description:
        'We focus on genuine emotions rather than forced poses.'
    },
    {
      icon: 'bi-eye',
      title: 'Attention to Detail',
      description:
        'Every little detail matters when creating your perfect story.'
    },
    {
      icon: 'bi-camera',
      title: 'Creative Perspective',
      description:
        'We turn ordinary moments into artistic and memorable photographs.'
    },
    {
      icon: 'bi-people',
      title: 'Personal Connection',
      description:
        'We believe the best photographs come from making you feel comfortable.'
    }
  ];

}
