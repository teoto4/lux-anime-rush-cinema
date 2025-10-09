import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContentService, Content } from '../../services/content.service';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../card/card.component';
import { Observable, map, switchMap, startWith } from 'rxjs';


@Component({
  selector: 'app-library',
  imports: [CommonModule, CardComponent],
  templateUrl: './library.component.html',
  styleUrl: './library.component.scss'
})
export class LibraryComponent {
  private contentService = inject(ContentService);
  private route = inject(ActivatedRoute);

  category$!: Observable<string>;
  filteredContent$!: Observable<Content[]>;

  ngOnInit(): void {
    this.contentService.loadContent();
    // 1️⃣ Получаем категорию из query params
    this.category$ = this.route.queryParams.pipe(
      map(params => params['category'] || 'movies')
    );

    // 2️⃣ Фильтруем контент по категории
    this.filteredContent$ = this.category$.pipe(
      switchMap(category =>
        this.contentService.content$.pipe(
          map(items => this.filterByCategory(items, category))
        )
      )
    );
  }

  private filterByCategory(items: Content[], category: string): Content[] {
    switch (category.toLowerCase()) {
      case 'movies':
        return items.filter(i => i.type.toLowerCase() === 'movie');
      case 'anime':
        return items.filter(i => i.type.toLowerCase() === 'anime');
      case 'cartoon':
        return items.filter(i => i.type.toLowerCase() === 'cartoon');
      case 'series':
        return items.filter(i => i.type.toLowerCase() === 'series');
      default:
        return items;
    }
  }
}
