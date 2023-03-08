import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PrivateheaderComponent } from './private/template/privateheader/privateheader.component';
import { PrivatenavbarComponent } from './private/template/privatenavbar/privatenavbar.component';
import { PrivateinicioComponent } from './private/sections/privateinicio/privateinicio.component';
import { PublicCardComponent } from './public/components/public-card/public-card.component';
import { PublicFavoritesComponent } from './public/components/public-favorites/public-favorites.component';
import { PublicShoppingcartComponent } from './public/components/public-shoppingcart/public-shoppingcart.component';
import { PublicClientComponent } from './public/pages/public-client/public-client.component';
import { PublicIndexComponent } from './public/pages/public-index/public-index.component';
import { PublicLoginComponent } from './public/pages/public-login/public-login.component';
import { PublicRegisterComponent } from './public/pages/public-register/public-register.component';
import { PublicContentComponent } from './public/template/public-content/public-content.component';
import { PublicNavbarComponent } from './public/template/public-navbar/public-navbar.component';
import { PrivateboutiqueComponent } from './private/sections/privateboutique/privateboutique.component';
import { PrivateclothesComponent } from './private/sections/privateboutique/subcomponents/privateclothes/privateclothes.component';
import { PrivatetrademarksComponent } from './private/sections/privateboutique/subcomponents/privatetrademarks/privatetrademarks.component';
import { PrivatetypeclothesComponent } from './private/sections/privateboutique/subcomponents/privatetypeclothes/privatetypeclothes.component';
import { PublicSearchComponent } from './public/components/public-search/public-search.component';
import { PublicItemComponent } from './public/components/public-item/public-item.component';
import { PublicUserService } from './services/public-user.service';
import { PublicProductService } from './services/public-product.service';
import { PrivateclothesformComponent } from './private/sections/privateboutique/subcomponents/privateclothesform/privateclothesform.component';
import { PrivatetrademarksformComponent } from './private/sections/privateboutique/subcomponents/privatetrademarksform/privatetrademarksform.component';
import { PrivatetypeclothesformComponent } from './private/sections/privateboutique/subcomponents/privatetypeclothesform/privatetypeclothesform.component';
import { PrivateiotComponent } from './private/sections/privateiot/privateiot.component';
import { PublicHeadComponent } from './public/template/public-head/public-head.component';
import { PublicHeaderComponent } from './public/template/public-header/public-header.component';
import { PublicCollectionComponent } from './public/components/public-collection/public-collection.component';
import { PublicGiftguideComponent } from './public/components/public-giftguide/public-giftguide.component';
import { PublicNewsComponent } from './public/components/public-news/public-news.component';

@NgModule({
  declarations: [
    AppComponent,
    PrivateheaderComponent,
    PrivatenavbarComponent,
    PrivateinicioComponent,
    PublicCardComponent,
    PublicFavoritesComponent,
    PublicShoppingcartComponent,
    PublicClientComponent,
    PublicIndexComponent,
    PublicLoginComponent,
    PublicRegisterComponent,
    PublicContentComponent,
    PublicNavbarComponent,
    PrivateboutiqueComponent,
    PrivateclothesComponent,
    PrivatetrademarksComponent,
    PrivatetypeclothesComponent,
    PublicSearchComponent,
    PublicItemComponent,
    PrivateclothesformComponent,
    PrivatetypeclothesformComponent,
    PrivatetrademarksformComponent,
    PrivateiotComponent,
    PublicHeadComponent,
    PublicHeaderComponent,
    PublicCollectionComponent,
    PublicGiftguideComponent,
    PublicNewsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    PublicUserService,
    PublicProductService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
