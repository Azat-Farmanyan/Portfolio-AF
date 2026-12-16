import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter, map, mergeMap } from 'rxjs/operators';

export interface SEOData {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly fallbackTitle = 'Azat Farmanyan - Software Engineer';
  private readonly defaultImage = 'https://azatfarmanyan.netlify.app/assets/og-image.jpg';
  private readonly baseUrl = 'https://azatfarmanyan.netlify.app';

  constructor(
    private title: Title,
    private meta: Meta,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private translate: TranslateService
  ) {}

  /**
   * Инициализация SEO для приложения
   */
  init(): void {
    this.applyDocumentLanguage();
    if (this.isHomePage()) {
      this.applyHomeSEO();
    }

    this.translate.onLangChange.subscribe(() => {
      this.applyDocumentLanguage();
      if (this.isHomePage()) {
        this.applyHomeSEO();
      }
    });

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        map(() => this.activatedRoute),
        map((route) => {
          while (route.firstChild) {
            route = route.firstChild;
          }
          return route;
        }),
        mergeMap((route) => route.data)
      )
      .subscribe((data) => {
        if (data['seo']) {
          this.updateSEO(data['seo']);
          return;
        }

        if (this.isHomePage()) {
          this.applyHomeSEO();
        }
      });
  }

  /**
   * SEO главной страницы: имя и профессия на языке интерфейса
   */
  applyHomeSEO(): void {
    this.translate
      .get([
        'welcome.owner_name',
        'welcome.owner_profession',
        'seo.home_description',
        'seo.home_keywords',
      ])
      .subscribe((translations) => {
        if (!this.isHomePage()) {
          return;
        }

        const ownerName = translations['welcome.owner_name'];
        const profession = translations['welcome.owner_profession'];
        const title =
          ownerName && profession
            ? `${ownerName} - ${profession}`
            : this.fallbackTitle;

        this.updateSEO({
          title,
          description: translations['seo.home_description'],
          keywords: translations['seo.home_keywords'],
          url: `${this.baseUrl}/home`,
        });
      });
  }

  /**
   * Обновление SEO мета-тегов
   */
  updateSEO(data: SEOData): void {
    const title = data.title || this.fallbackTitle;
    const description = data.description || '';
    const image = data.image || this.defaultImage;
    const url = data.url || this.baseUrl + this.router.url;
    const type = data.type || 'website';
    const keywords = data.keywords || 'Azat Farmanyan, Software Engineer, Angular, React, TypeScript';

    // Обновление title
    this.title.setTitle(title);

    // Primary Meta Tags
    this.meta.updateTag({ name: 'title', content: title });
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: keywords });

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: type });

    // Twitter Card
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.meta.updateTag({ name: 'twitter:url', content: url });

    // Canonical URL
    this.updateCanonicalUrl(url);
    this.applyDocumentLanguage();
  }

  getCurrentLang(): string {
    return this.translate.currentLang || this.translate.getDefaultLang() || 'en';
  }

  /**
   * Обновление canonical URL
   */
  private updateCanonicalUrl(url: string): void {
    let link: HTMLLinkElement | null = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private applyDocumentLanguage(): void {
    const lang = this.getCurrentLang();
    document.documentElement.lang = lang;
    this.meta.updateTag({
      name: 'language',
      content: lang === 'ru' ? 'Russian' : 'English',
    });
    this.meta.updateTag({
      property: 'og:locale',
      content: lang === 'ru' ? 'ru_RU' : 'en_US',
    });
  }

  private isHomePage(): boolean {
    const path = this.router.url.split('#')[0].split('?')[0];
    return path === '/' || path === '/home' || path.startsWith('/home');
  }

  /**
   * Добавление структурированных данных (JSON-LD)
   * @param data - данные для структурированной разметки
   * @param id - уникальный идентификатор скрипта (по умолчанию 'structured-data')
   */
  addStructuredData(data: any, id: string = 'structured-data'): void {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    script.id = id;

    // Удаляем старые структурированные данные с таким же ID, если есть
    const existingScript = document.getElementById(id);
    if (existingScript) {
      existingScript.remove();
    }

    document.head.appendChild(script);
  }

  /**
   * Удаление всех структурированных данных
   */
  clearStructuredData(): void {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    scripts.forEach(script => script.remove());
  }

  /**
   * Получение структурированных данных для Person
   */
  getPersonStructuredData(): any {
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Azat Farmanyan',
      jobTitle: 'Software Engineer',
      alternateName: 'Frontend Developer',
      url: this.baseUrl,
      sameAs: [
        'https://www.linkedin.com/in/azat-farmanyan/',
        'https://github.com/Azat-Farmanyan',
        'https://t.me/AzatFarmanyan',
        'https://discordapp.com/users/908978735020146719/',
        'https://www.instagram.com/azat_09.5/',
        'https://www.facebook.com/profile.php?id=100007929288834'
      ],
      knowsAbout: [
        'Angular',
        'React',
        'TypeScript',
        'JavaScript',
        'Node.js',
        'SCSS',
        'HTML',
        'CSS',
        'Frontend Development',
        'Web Development',
        'Full Stack Development',
        'REST API',
        'RxJS',
        'NgRx',
        'Angular Material'
      ],
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Samtskhe-Javakheti State University',
        description: 'Faculty of Engineering, Agriculture, and Life Sciences'
      }
    };
  }

  /**
   * Получение структурированных данных для Portfolio
   */
  getPortfolioStructuredData(): any {
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Azat Farmanyan Portfolio',
      description: 'Portfolio of Azat Farmanyan, Software Engineer. Experience with Angular, React, and TypeScript.',
      url: this.baseUrl,
      author: {
        '@type': 'Person',
        name: 'Azat Farmanyan'
      },
      creator: {
        '@type': 'Person',
        name: 'Azat Farmanyan'
      }
    };
  }
}
