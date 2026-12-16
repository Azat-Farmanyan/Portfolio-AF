import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();

  constructor(private router: Router, private cvService: CvService) {}

  navigateTo(path: string, fragment: string) {
    this.router.navigate([`/${path}`], { fragment: `${fragment}` });
  }

  downloadCV(): void {
    this.cvService.download();
  }
}
