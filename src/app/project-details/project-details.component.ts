import {
  Component,
  Input,
  OnInit,
  OnChanges,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { Project, ProjectsService } from '../services/projects.service';
import { Subscription } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { Skill, SkillsService } from '../services/skills.service';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../services/language.service';
import { RouteService } from '../services/route.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.scss'],
})
export class ProjectDetailsComponent implements OnInit {
  project: Project | null;
  previousProject: Project | null = null;
  nextProject: Project | null = null;
  showInstruction: boolean = false;

  private routeSub: Subscription;
  private projectSub: Subscription;
  private languageSubs: Subscription;
  private previousPathSubs: Subscription;

  projectID: number;
  screenshots: string[] = [];
  currentLanguage: string = this.languageService.activeLanguage();

  tools: Skill[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private projectsService: ProjectsService,
    private skillsService: SkillsService,
    private translate: TranslateService,
    public languageService: LanguageService,
    private routeService: RouteService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.languageSubs = this.languageService.language$.subscribe((lang) => {
      this.currentLanguage = lang;
      // this.getProject(+params['id']);

      this.getPostIdFromRoute();
    });
  }

  showInstructionModal() {
    if (this.project) {
      if (this.project.seeLive.includes('netlify')) {
        this.showInstruction = true;
      } else {
        // console.log(this.project.seeLive);

        window.open(this.project.seeLive, '_blank');
      }
    }

    // project.seeLive
  }

  getPostIdFromRoute() {
    this.routeSub?.unsubscribe();
    this.routeSub = this.route.params.subscribe((params) => {
      this.projectID = +params['id'];

      this.getProject(+params['id']);
    });
  }
  getProject(projectID: number) {
    this.projectSub?.unsubscribe();
    this.projectSub = this.projectsService
      .getProjectById(this.currentLanguage, projectID)
      .subscribe((project) => {
        // console.log(project);

        if (this.project === null) {
          this.back();
        }

        this.project = project;
        this.setAdjacentProjects(projectID);

        if (project) {
          this.translate
            .get(['welcome.owner_name', 'welcome.owner_profession'])
            .subscribe((translations) => {
              const ownerName = translations['welcome.owner_name'];
              const profession = translations['welcome.owner_profession'];
              const projectTitle = `${project.title} - ${ownerName}`;
              const projectDescription = Array.isArray(project.description)
                ? (project.descriptionShort || project.description[0] || `${project.title} — ${ownerName}, ${profession}`)
                : (project.description || `${project.title} — ${ownerName}, ${profession}`);
              const projectKeywords = project.tools?.join(', ') || 'Frontend, Web Development';
              const projectImage = project.banner
                ? `https://azatfarmanyan.netlify.app/assets/screenshots/${project.banner}`
                : 'https://azatfarmanyan.netlify.app/assets/og-image.jpg';

              this.seoService.updateSEO({
                title: projectTitle,
                description: projectDescription,
                keywords: `${projectKeywords}, ${ownerName}, ${profession}`,
                image: projectImage,
                url: `https://azatfarmanyan.netlify.app/details/${projectID}`,
                type: 'article'
              });

              this.seoService.addStructuredData({
                '@context': 'https://schema.org',
                '@type': 'CreativeWork',
                name: project.title,
                description: projectDescription,
                url: `https://azatfarmanyan.netlify.app/details/${projectID}`,
                image: projectImage,
                author: {
                  '@type': 'Person',
                  name: ownerName
                },
                creator: {
                  '@type': 'Person',
                  name: ownerName
                }
              }, `structured-data-project-${projectID}`);
            });
        }

        if (this.project?.screenshots) {
          this.tools = [];
          this.project.tools.forEach((tool) => {
            const toolRes = this.skillsService.getSkillByName(tool);

            if (toolRes) {
              if (!this.tools.includes(toolRes)) this.tools.push(toolRes);
            }
          });
          this.screenshots = [...this.project.screenshots];
        }
      });
  }

  openProject(id: number): void {
    localStorage.setItem('scrollId', String(id));
    this.router.navigate(['/details', id]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  back() {
    this.router.navigate(['/home'], {
      fragment: 'projects',
    });
  }

  private setAdjacentProjects(currentId: number): void {
    const projects = this.projectsService.projects;
    const currentIndex = projects.findIndex((project) => project.id === currentId);

    if (currentIndex === -1 || projects.length < 2) {
      this.previousProject = null;
      this.nextProject = null;
      return;
    }

    const lastIndex = projects.length - 1;
    this.previousProject = projects[currentIndex === 0 ? lastIndex : currentIndex - 1];
    this.nextProject = projects[currentIndex === lastIndex ? 0 : currentIndex + 1];
  }

  ngOnDestroy(): void {
    if (this.routeSub) this.routeSub.unsubscribe();
    if (this.projectSub) this.projectSub.unsubscribe();
    if (this.languageSubs) this.languageSubs.unsubscribe();
    if (this.previousPathSubs) this.previousPathSubs.unsubscribe();
  }
}
