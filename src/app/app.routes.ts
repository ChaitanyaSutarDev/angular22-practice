import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { Blog } from './blog/blog';
import { SipCalculator } from './sip-calculator/sip-calculator';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
    {path: "home" ,component:Home},
    {path:"aboutus",component:AboutUs},
    {path:"blog",component:Blog},
    {path:"contactus",component:ContactUs},
    {path:"sipCalculator",component:SipCalculator},
    {path:"dashboard",component:Dashboard},
    {path:"",component:Home,pathMatch:'full'}
];
