import { Component, Input, OnInit, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { SkillGroup, SkillsService } from 'src/app/services/skills.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() activeSection: string = '';
  @ViewChild('contentWrapper', { static: false }) contentWrapper!: ElementRef;
  skillGroups: SkillGroup[] = [];
  readMore = false;
  private intersectionObserver?: IntersectionObserver;

  constructor(private skillsService: SkillsService) {
    this.skillGroups = this.skillsService.getSkillGroups();
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.setupScrollAnimation();
  }

  ngOnDestroy(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
  }

  private setupScrollAnimation(): void {
    if (typeof IntersectionObserver === 'undefined') {
      // Fallback для браузеров без поддержки IntersectionObserver
      // Показываем карточки сразу, если нет поддержки IntersectionObserver
      setTimeout(() => {
        if (this.contentWrapper) {
          const cards = this.contentWrapper.nativeElement.querySelectorAll('.text-card.scroll-animate');
          cards.forEach((card: HTMLElement) => {
            card.classList.add('visible');
          });
        }
      }, 100);
      return;
    }

    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15 // Срабатывает, когда 15% элемента видно
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Отключаем наблюдение после появления, чтобы анимация не повторялась
          this.intersectionObserver?.unobserve(entry.target);
        }
      });
    }, options);

    // Наблюдаем за карточками после небольшой задержки, чтобы DOM был готов
    setTimeout(() => {
      if (this.contentWrapper) {
        const cards = this.contentWrapper.nativeElement.querySelectorAll('.text-card.scroll-animate');
        cards.forEach((card: HTMLElement) => {
          // Проверяем, видна ли карточка уже при загрузке
          const rect = card.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

          if (isVisible) {
            // Если карточка уже видна, добавляем класс с небольшой задержкой
            setTimeout(() => {
              card.classList.add('visible');
            }, 100);
          } else {
            // Иначе начинаем наблюдение
            this.intersectionObserver?.observe(card);
          }
        });
      }
    }, 100);
  }
}
