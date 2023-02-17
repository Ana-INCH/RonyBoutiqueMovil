import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PubliccardsComponent } from './public/components/publiccards/publiccards.component';
// import { PubliccardsComponent } from './public/components/publiccards/publiccards.component';
import { PrivateNavbarComponent } from './private/template/private-navbar/private-navbar.component';

@NgModule({
  declarations: [
    AppComponent,
    PubliccardsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
