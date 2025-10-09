import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContentService, Content } from '../../services/content.service';
import { of, switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-content',
  imports: [CommonModule],
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss'
})
export class ContentComponent {
  content?: Content;
  loading = true;
  error?: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contentService: ContentService
  ) {}

  ngOnInit(): void {
    // 1️⃣ Пробуем получить данные из state (если переходили через карточку)
    const nav = this.router.getCurrentNavigation();
    const stateContent = nav?.extras?.state as Content | undefined;

    if (stateContent) {
      this.content = stateContent;
      this.loading = false;
      return;
    }

    // 2️⃣ Если state нет (например, пользователь обновил страницу)
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (!id) {
          this.error = 'ID контента не найден';
          return of(null);
        }
        return this.contentService.getContentById(id);
      })
    ).subscribe({
      next: content => {
        if (!content) {
          this.error = 'Контент не найден';
        } else {
          this.content = content;
        }
        this.loading = false;
      },
      error: err => {
        this.error = 'Ошибка при загрузке контента';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
