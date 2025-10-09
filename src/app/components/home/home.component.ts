import { CommonModule } from '@angular/common';
import { ContentService } from '../../services/content.service';
import { CardComponent } from './../card/card.component';
import { Component, inject } from '@angular/core';
import {map} from 'rxjs/operators';


@Component({
  selector: 'app-home',
  imports: [CommonModule, CardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private contentService = inject(ContentService);

  content$ = this.contentService.content$;


  latest$ = this.contentService.content$.pipe(
    map(items => items.slice(-4))
  );

  anime$ = this.contentService.content$.pipe(
    map(items => items.filter(i => i.type === 'Anime'))
  );
  
  movie$ = this.contentService.content$.pipe(
    map(items => items.filter(i => i.type === 'Movie'))
  );

  // topRated$ = this.contentService.content$.pipe(
  //   map(items => items.filter(i => i.rating >= 4.5))
  // );


  constructor(){
    this.contentService.loadContent();
    console.log(this.latest$);
  }
  
 

}
