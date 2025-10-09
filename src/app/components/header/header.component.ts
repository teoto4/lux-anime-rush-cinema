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
  isDark = true;

  constructor(private router: Router){}
  
    ngOnInit() {
      const savedTheme = localStorage.getItem('theme');

      if (savedTheme === 'light') {
        document.body.classList.remove('dark');
        this.isDark = false;
      } else {
        document.body.classList.add('dark');
        this.isDark = true;
      }
    }

    toggleTheme() {
      this.isDark = !this.isDark;

      if (this.isDark) {
        document.body.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.body.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    }
 

  searchMode(active:boolean){
    this.searchActive = active;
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
