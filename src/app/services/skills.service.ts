import { Injectable } from '@angular/core';

export interface Skill {
  name: string;
  img?: string;
  website?: string;
}

export interface SkillGroup {
  labelKey: string;
  noteKey?: string;
  skills: Skill[];
}

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  private skills: Skill[] = [
    { name: 'Angular', img: 'angular.png', website: 'https://angular.dev/' },
    { name: 'React', img: 'react.png', website: 'https://react.dev/' },
    {
      name: 'HTML',
      img: 'html.png',
      website: 'https://developer.mozilla.org/en-US/docs/Glossary/HTML5',
    },
    { name: 'CSS', img: 'css.png', website: 'https://www.w3.org/TR/CSS/#css' },
    { name: 'SCSS', img: 'SCSS.png', website: 'https://sass-lang.com/' },
    { name: 'LESS', img: 'less.png', website: 'https://lesscss.org/' },
    {
      name: 'JavaScript',
      img: 'javascript.png',
      website: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    },
    {
      name: 'TypeScript',
      img: 'typescript.png',
      website: 'https://www.typescriptlang.org/',
    },
    {
      name: 'Angular Material',
      img: 'material.png',
      website: 'https://material.angular.io/',
    },
    {
      name: 'Material',
      img: 'material.png',
      website: 'https://material.angular.io/',
    },
    {
      name: 'Angular CDK',
      img: 'cdk.png',
      website: 'https://material.angular.io/cdk/',
    },
    {
      name: 'Taiga UI',
      img: 'taiga.png',
      website: 'https://taiga-ui.dev/',
    },
    {
      name: 'PrimeNG',
      img: 'primeng-logo.png',
      website: 'https://primeng.org/',
    },
    { name: 'GraphQL', img: 'graphql.png', website: 'https://graphql.org/' },
    { name: 'RxJS', img: 'rxjs.png', website: 'https://rxjs.dev/' },
    { name: 'RxJs', img: 'rxjs.png', website: 'https://rxjs.dev/' },
    { name: 'Node.js', img: 'node-js.svg', website: 'https://nodejs.org/en' },
    { name: 'nodeJS', img: 'node-js.svg', website: 'https://nodejs.org/en' },
    { name: 'NgRx', img: 'ngrx.png', website: 'https://ngrx.io/docs' },
    { name: 'Ionic', img: 'ionic.png', website: 'https://ionicframework.com/' },
    { name: 'Docker', img: 'docker.png', website: 'https://www.docker.com/' },
    {
      name: 'DevExtreme',
      img: 'devextreme.png',
      website: 'https://js.devexpress.com/',
    },
    { name: 'Git', img: 'git.png', website: 'https://git-scm.com/' },
    { name: 'GIT', img: 'git.png', website: 'https://git-scm.com/' },
    { name: 'GitHub', img: 'github.png', website: 'https://github.com/' },
    { name: 'GITHUB', img: 'github.png', website: 'https://github.com/' },
    {
      name: 'VS Code',
      img: 'vscode.png',
      website: 'https://code.visualstudio.com/',
    },
    {
      name: 'VisualStudio',
      img: 'visualstudio.png',
      website: 'https://visualstudio.microsoft.com/',
    },
    {
      name: 'Sublime',
      img: 'sublime.png',
      website: 'https://www.sublimetext.com/',
    },
    {
      name: 'Chrome DevTools',
      img: 'chrome.png',
      website: 'https://developer.chrome.com/docs/devtools',
    },
    { name: 'Linux', img: 'lunux.png', website: 'https://ubuntu.com/' },
    {
      name: 'Jira',
      img: 'jira.png',
      website: 'https://www.atlassian.com/software/jira',
    },
    {
      name: 'Atlassian Jira',
      img: 'jira.png',
      website: 'https://www.atlassian.com/software/jira',
    },
    { name: 'Figma', img: 'figma.png', website: 'https://www.figma.com/' },
    {
      name: 'Photoshop',
      img: 'photoshop.png',
      website: 'https://www.adobe.com/ru/products/photoshop.html',
    },
    {
      name: 'Illustrator',
      img: 'illustrator.png',
      website: 'https://www.adobe.com/products/illustrator.html',
    },
    { name: 'Express', website: 'https://expressjs.com/' },
    { name: 'REST' },
    { name: 'WebSockets' },
    { name: 'C#' },
    { name: '.NET', website: 'https://dotnet.microsoft.com/' },
    { name: 'GitLab', website: 'https://gitlab.com/' },
    { name: 'GitLab CI/CD', website: 'https://docs.gitlab.com/ee/ci/' },
    { name: 'Jest', website: 'https://jestjs.io/' },
    { name: 'Cursor AI', website: 'https://cursor.com/' },
    { name: 'ChatGPT', website: 'https://chatgpt.com/' },
    { name: 'Claude Code', website: 'https://www.anthropic.com/' },
  ];

  private skillGroups: SkillGroup[] = [
    {
      labelKey: 'about.skills_frontend',
      skills: this.pick([
        'Angular',
        'React',
        'TypeScript',
        'JavaScript',
        'RxJS',
        'NgRx',
        'Ionic',
        'PrimeNG',
        'Taiga UI',
        'Material',
        'DevExtreme',
        'HTML',
        'CSS',
        'SCSS',
      ]),
    },
    {
      labelKey: 'about.skills_backend',
      skills: this.pick([
        'Node.js',
        'Express',
        'GraphQL',
        'REST',
        'WebSockets',
        'Docker',
        'C#',
        '.NET',
      ]),
    },
    {
      labelKey: 'about.skills_tools',
      skills: this.pick([
        'Git',
        'GitHub',
        'GitLab',
        'GitLab CI/CD',
        'VS Code',
        'Chrome DevTools',
        'Linux',
        'Jira',
        'Figma',
        'Jest',
      ]),
    },
    {
      labelKey: 'about.skills_ai',
      noteKey: 'about.skills_ai_note',
      skills: this.pick(['Cursor AI', 'ChatGPT', 'Claude Code']),
    },
  ];

  getSkills(): Skill[] {
    return this.skills;
  }

  getSkillGroups(): SkillGroup[] {
    return this.skillGroups;
  }

  getSkillByName(skillName: string): Skill | undefined {
    return this.skills.find((skill) => skill.name === skillName);
  }

  private pick(names: string[]): Skill[] {
    return names
      .map((name) => this.getSkillByName(name))
      .filter((skill): skill is Skill => !!skill);
  }
}
