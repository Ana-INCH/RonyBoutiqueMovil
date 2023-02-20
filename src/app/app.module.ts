import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PrivateheaderComponent } from './private/template/privateheader/privateheader.component';
import { PrivatenavbarComponent } from './private/template/privatenavbar/privatenavbar.component';
import { PrivateinicioComponent } from './private/sections/privateinicio/privateinicio.component';

@NgModule({
  declarations: [
    AppComponent,
    PrivateheaderComponent,
    PrivatenavbarComponent,
    PrivateinicioComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
