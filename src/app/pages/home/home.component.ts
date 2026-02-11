import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  postImages: string[] = [
    'assets/img/briefing.gif',
    'assets/img/analyse.gif',
    'assets/img/programming.gif',
    'assets/img/design.gif'
  ];

  postTexts: string[] = [
    'BRIEFING',
    'ANALYSIEREN',
    'PROGRAMMING',
    'DESIGN'
  ];

  postLink: string[] = [
    '/briefing',
    '/analysieren',
    '/programming',
    '/design'
  ];

}
