import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrivateinicioComponent } from './private/sections/privateinicio/privateinicio.component';

const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  {
    path: "inicio",
    component: PrivateinicioComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
