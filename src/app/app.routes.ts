import { ProfileComponent } from './components/profile/profile.component';
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LibraryComponent } from './components/library/library.component';

export const routes: Routes = [
    {
        path:"",
        component: HomeComponent,
    },
    {
        path:"library",
        component: LibraryComponent,
    },
    {
        path:"profile",
        component:ProfileComponent,
    }
    

];
