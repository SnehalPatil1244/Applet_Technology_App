import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.scss']
})
export class ServiceComponent implements OnInit {


  services = [
    {
      title: 'Web Development',
      description: 'We design and develop responsive, high-performance websites tailored to your business goals.',
      image: 'assets/images/serviceone.png',
      dark: false
    },
    {
      title: 'App Development',
      description: 'We build user-friendly mobile applications for Android and iOS with smooth performance and modern design.',
      image: 'assets/images/servicetwo.jpg',
      dark: true
    },
    {
      title: 'Digital Marketing',
      description: 'We help your brand reach the right audience through SEO, social media marketing and ads.',
      image: 'assets/images/servicethree.png',
      dark: false
    },
    {
      title: 'Technical Support',
      description: 'We provide reliable technical assistance, website maintenance and troubleshooting.',
      image: 'assets/images/servicefour.png',
      dark: true
    }
  ];


constructor() { }

ngOnInit(): void {
}



}
