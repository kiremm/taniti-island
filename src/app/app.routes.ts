import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { Discover } from './discover/discover';

export const routes: Routes = [
  { path: '', component: Welcome, title: 'Explore Taniti Island' },
  { path: 'discover', component: Discover, title: 'Discover Taniti' },
  { path: '**', redirectTo: '' }
];
