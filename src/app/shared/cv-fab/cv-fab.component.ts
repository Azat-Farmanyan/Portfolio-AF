import { Component } from '@angular/core';
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-cv-fab',
  templateUrl: './cv-fab.component.html',
  styleUrls: ['./cv-fab.component.scss'],
})
export class CvFabComponent {
  constructor(private cvService: CvService) {}

  downloadCV(): void {
    this.cvService.download();
  }
}
