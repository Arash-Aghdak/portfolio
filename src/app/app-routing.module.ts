import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { HomeComponent } from './pages/home/home.component';
import { ContactUsComponent } from './pages/contact-me/contact-us.component';
import { HeaderComponent } from './header/header.component';
import { AboutmeComponent } from './pages/aboutme/aboutme.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { BriefingComponent } from './pages/card/briefing/briefing.component';
import { AnalysierenComponent } from './pages/card/analysieren/analysieren.component';
import { ProgrammingComponent } from './pages/card/programming/programming.component';
import { DesignComponent } from './pages/card/design/design.component';

const routes: Routes = [
  {path:'', component: HomeComponent},
  {path:'home', component: HomeComponent},
  {path: 'header', component: HeaderComponent},
  {path: 'contact-me', component: ContactUsComponent},
  {path:'about-me', component: AboutmeComponent},
  {path:'portfolio', component: PortfolioComponent},
  {path:'briefing', component: BriefingComponent},
  {path:'analysieren', component: AnalysierenComponent},
  {path:'programming', component: ProgrammingComponent},
  {path:'design', component: DesignComponent},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
            scrollPositionRestoration: 'top',
            anchorScrolling: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
