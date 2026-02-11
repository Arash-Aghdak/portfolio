import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainComponent } from './main/main.component';
import { HomeComponent } from './pages/home/home.component';
import { NavComponent } from './main/nav/nav.component';
import { ContactUsComponent } from './pages/contact-me/contact-us.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './header/header.component';
import { AboutmeComponent } from './pages/aboutme/aboutme.component';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TextComponent } from './pages/home/text/text.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component'
import { FormsModule } from '@angular/forms';
import { CardComponent } from './pages/card/card.component';
import { FooterComponent } from './footer/footer.component';
import { BriefingComponent } from './pages/card/briefing/briefing.component';
import { AnalysierenComponent } from './pages/card/analysieren/analysieren.component';
import { ProgrammingComponent } from './pages/card/programming/programming.component';
import { DesignComponent } from './pages/card/design/design.component';
import { CanvasDirective } from './canvas.directive';
import { NgImageSliderModule } from 'ng-image-slider';

@NgModule({
  declarations: [
    AppComponent,
    MainComponent,
    HomeComponent,
    NavComponent,
    ContactUsComponent,
    HeaderComponent,
    AboutmeComponent,
    TextComponent,
    PortfolioComponent,
    CardComponent,
    FooterComponent,
    BriefingComponent,
    AnalysierenComponent,
    ProgrammingComponent,
    DesignComponent,
    CanvasDirective,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatToolbarModule,
    FormsModule,
    NgImageSliderModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
