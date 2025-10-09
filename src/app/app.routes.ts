import { ProfileComponent } from './components/profile/profile.component';
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LibraryComponent } from './components/library/library.component';
import { ContentComponent } from './components/content/content.component';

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
        path:"content/:id",
        component: ContentComponent,
    },
    {
        path:"profile",
        component:ProfileComponent,
    }
    

];
