import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'portfolio';
  postTexts = [
    'BRIEFING',
    'ANALYSIEREN',
    'PROGRAMMING',
    'DESIGN',
  ];
  postImages = [
    'assets/img/DA.gif',
    'assets/img/DA2.gif',
    'assets/img/DA3.gif',
    'assets/img/DA4.gif',
  ];
  postLink = [
    '/briefing',
    '/analysieren',
    '/programming',
    '/design',
  ];
}
