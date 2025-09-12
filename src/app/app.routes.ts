import { Routes } from '@angular/router';

import {ChallengeComponent} from "../components/challenge.component";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'challenge',
    pathMatch: 'full',
  },
  {
    path: 'challenge',
    title: 'ManhattanDistance',
    component: ChallengeComponent,
    loadChildren: () =>
        import('../challenge.module').then(m => m.ChallengeModule),
  },
];
