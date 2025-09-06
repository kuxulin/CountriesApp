import { Component, inject } from '@angular/core';
import { debounceTime, Observable } from 'rxjs';
import CountryShort from '../../models/country-short';
import { CountryService } from '../../services/country.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import CountryRandom from '../../models/country-random';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-countries',
    imports: [
        CommonModule,
        MatCardModule,
        FormsModule,
        MatInputModule,
        MatIconModule,
        RouterLink,
    ],
    templateUrl: './countries.component.html',
    styleUrl: './countries.component.scss'
})
export class CountriesComponent {
  private _service = inject(CountryService);
  countries$: Observable<CountryShort[]>;
  randomCountries$: Observable<CountryRandom[]>;

  ngOnInit() {
    this.fetchCountries();
    this.randomCountries$ = this._service.getRandomCountriesInfo();
  }

  fetchCountries(partialName?: string) {
    this.countries$ = this._service.getAllCountries(partialName);
  }
}
