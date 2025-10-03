import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  searchActive = true;

  constructor(private router: Router){}

 

  searchMode(active:boolean){
    this.searchActive = active;
  }

  toggleTheme(){
    document.body.classList.toggle('dark');
  }

  goToProfile(){
    this.router.navigate(['/profile']);
  }

  goToHome(){
    this.router.navigate(['/']);
  }

  goToCategory(category: string){
    this.router.navigate(['/library'], {queryParams:{category}});
  }
}
