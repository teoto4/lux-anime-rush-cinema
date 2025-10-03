import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-library',
  imports: [],
  templateUrl: './library.component.html',
  styleUrl: './library.component.scss'
})
export class LibraryComponent {

  category:string | null = null;


  constructor(private route: ActivatedRoute){

  }

  ngOnInit(): void{
    this.route.queryParams.subscribe(params =>{
      this.category = params['category'] || 'movies'
    })
  }
}
