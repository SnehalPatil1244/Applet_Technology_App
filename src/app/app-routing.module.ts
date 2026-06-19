import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Pages/home-Page/home.component';
import { AboutPageComponent } from './Pages/about-page/about-page.component';
import { SeriveComponent } from './Pages/service-Page/serive.component';
import { BlogPageComponent } from './Pages/blog-page/blog-page.component';
import { ContactPageComponent } from './Pages/contact-page/contact-page.component';

const routes: Routes = [
  {
    path : '',
    component : HomeComponent
  },
  {
    path : 'about',
    component : AboutPageComponent
  },
  {
    path : 'service',
    component : SeriveComponent
  },
  {
    path : 'blog',
    component : BlogPageComponent
  },
  {
    path : 'contact',
    component : ContactPageComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
