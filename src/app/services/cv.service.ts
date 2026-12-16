import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CvService {
  private readonly fileUrl =
    'assets/cv/Azat Farmanyan - CV - Software Engineer.pdf';
  private readonly fileName = 'Azat Farmanyan - CV - Software Engineer';

  download(): void {
    const link = document.createElement('a');
    link.href = this.fileUrl;
    link.download = this.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
