import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrivateboutiqueComponent } from './private/sections/privateboutique/privateboutique.component';
import { PrivateinicioComponent } from './private/sections/privateinicio/privateinicio.component';
import { PrivateiotComponent } from './private/sections/privateiot/privateiot.component';
import { PublicCardComponent } from './public/components/public-card/public-card.component';
import { PublicCollectionComponent } from './public/components/public-collection/public-collection.component';
import { PublicFavoritesComponent } from './public/components/public-favorites/public-favorites.component';
import { PublicGiftguideComponent } from './public/components/public-giftguide/public-giftguide.component';
import { PublicNewsComponent } from './public/components/public-news/public-news.component';
import { PublicSearchComponent } from './public/components/public-search/public-search.component';
import { PublicShoppingcartComponent } from './public/components/public-shoppingcart/public-shoppingcart.component';
import { PublicClientComponent } from './public/pages/public-client/public-client.component';
import { PublicIndexComponent } from './public/pages/public-index/public-index.component';
import { PublicLoginComponent } from './public/pages/public-login/public-login.component';
import { PublicRegisterComponent } from './public/pages/public-register/public-register.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: "dashboard/inicio",
    component: PrivateinicioComponent
  }, 
  {
    path: "dashboard/boutique",
    component: PrivateboutiqueComponent
  },
  {
    path: "dashboard/iot",
    component: PrivateiotComponent
  },

  //Componentes:
  { path: "shoppingcart", component: PublicShoppingcartComponent },
  { path: "favorites", component: PublicFavoritesComponent },
  { path: "card", component: PublicCardComponent },
  //[PublicUrlGuard]
  //Paginas:canActivate:
  { path: "index", component: PublicIndexComponent },
  { path: "login", component: PublicLoginComponent },
  { path: "register", component: PublicRegisterComponent },
  { path: "client", component: PublicClientComponent },
  {path: "search", component: PublicSearchComponent},
  {path: "collection", component:PublicCollectionComponent},
  {path: "gift", component:PublicGiftguideComponent},
  {path: "news", component: PublicNewsComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
