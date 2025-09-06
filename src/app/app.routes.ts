import { Routes } from '@angular/router';
import { CountriesComponent } from './components/home/countries.component';
import { CountryDetailsComponent } from './components/country-details/country-details.component';

export const routes: Routes = [
  {
    path: 'countries',
    component: CountriesComponent,
  },
  {
    path: '',
    redirectTo: '/countries',
    pathMatch: 'full',
  },
  {
    path: 'countries/:countryCode',
    component: CountryDetailsComponent,
  },
];
