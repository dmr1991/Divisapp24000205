import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GTQaUSD } from './GTQaUSD.page';

const routes: Routes = [
  {
    path: '',
    component: GTQaUSD,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GTQaUSDRoutingModule {}
