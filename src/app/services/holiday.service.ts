import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import Holiday from '../models/holiday';

@Injectable({
  providedIn: 'root',
})
export class HolidayService {
  private _httpClient = inject(HttpClient);
  private _apiUrl = 'https://date.nager.at/api/v3/';

  getCountryHolidays(code: string, year: number) {
    return this._httpClient.get<Holiday[]>(
      `${this._apiUrl}PublicHolidays/${year}/${code}`,
    );
  }
}
