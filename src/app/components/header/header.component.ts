import { Component, OnInit } from '@angular/core';

interface Service {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  constructor() { }


  menuOpen = false;
  servicesOpen = false;

  services: Service[] = [
    { name: 'Web Development', icon: 'bi-code-slash' },
    { name: 'Mobile App Development', icon: 'bi-phone' },
    { name: 'Digital Marketing', icon: 'bi-megaphone' },
    { name: 'Technical Support', icon: 'bi-headset' },
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  toggleServices(): void {
    this.servicesOpen = !this.servicesOpen;
  }

  openServices(): void {
    this.servicesOpen = true;
  }

  closeServices(): void {
    this.servicesOpen = false;
  }
}



