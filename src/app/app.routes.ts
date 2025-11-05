import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { Aboutpage } from './aboutpage/aboutpage';
import { Blogpage } from './blogpage/blogpage';
import { Contactpage } from './contactpage/contactpage';


export const routes: Routes = [
    { path: '', component: Homepage },
    { path: 'about', component: Aboutpage },
    { path: 'blog', component: Blogpage },
    { path: 'contact', component: Contactpage },
];
