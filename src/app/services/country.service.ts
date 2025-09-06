import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import CountryShort from '../models/country-short';
import { forkJoin, map, merge, Observable, switchMap } from 'rxjs';
import Holiday from '../models/holiday';
import CountryRandom from '../models/country-random';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private _httpClient = inject(HttpClient);
  private _apiUrl = 'https://date.nager.at/api/v3/';

  getAllCountries(partialName?: string) {
    return this._httpClient
      .get<CountryShort[]>(`${this._apiUrl}AvailableCountries`)
      .pipe(
        map((countries) => {
          if (!partialName) return countries;
          else return countries.filter((c) => c.name.includes(partialName));
        }),
      );
  }

  getRandomCountriesInfo(): Observable<CountryRandom[]> {
    return this.getAllCountries().pipe(
      map((countries) => {
        let result: CountryShort[] = [];

        for (let i = 0; i < 3; i++) {
          let index = Math.floor(Math.random() * (countries.length - 1));
          let randomCountry = countries[index];

          if (result.find((c) => c.countryCode === randomCountry.countryCode))
            i--;
          else result.push(randomCountry);
        }

        return result;
      }),
      switchMap((countries) => {
        let observables: Observable<CountryRandom>[] = [];

        countries.forEach((c) =>
          observables.push(this.transformToRandomCountry(c)),
        );

        return forkJoin(observables);
      }),
    );
  }

  private transformToRandomCountry(country: CountryShort) {
    return this._httpClient
      .get<
        Holiday[]
      >(`${this._apiUrl}NextPublicHolidays/${country.countryCode}`)
      .pipe(
        map((holidays) => holidays[0]),
        map((holiday) => {
          let result: CountryRandom = {
            name: country.name,
            countryCode: country.countryCode,
            holiday,
          };

          return result;
        }),
      );
  }
}
