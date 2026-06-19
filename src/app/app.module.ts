import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AboutComponent } from './components/about/about/about.component';
import { ServiceComponent } from './components/service/service.component';
import { WhyChooseUsComponent } from './components/why-Choose-Us/why-choose-us/why-choose-us.component';
import { WorkProcessComponent } from './components/Work-Process/work-process/work-process.component';
import { TestimonialsComponent } from './components/Testimonials/testimonials/testimonials.component';
import { BlogComponent } from './components/Blog/blog/blog.component';
import { ContactComponent } from './components/contact/contact/contact.component';
import { AboutPageComponent } from './Pages/about-page/about-page.component';
import { BlogPageComponent } from './Pages/blog-page/blog-page.component';
import { ContactPageComponent } from './Pages/contact-page/contact-page.component';
import { SeriveComponent } from './Pages/service-Page/serive.component';
import { HomeComponent } from './Pages/home-Page/home.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { BannerComponent } from './components/banner/banner.component';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    AboutComponent,
    ServiceComponent,
    WhyChooseUsComponent,
    WorkProcessComponent,
    TestimonialsComponent,
    BlogComponent,
    ContactComponent,
    AboutPageComponent,
    BlogPageComponent,
    ContactPageComponent,
    SeriveComponent,
    HomeComponent,
    NavBarComponent,
    BannerComponent,
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
