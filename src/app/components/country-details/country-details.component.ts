import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import Country from '../../models/country';
import Holiday from '../../models/holiday';
import { HolidayService } from '../../services/holiday.service';
import { ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-country-details',
  standalone: true,
  imports: [MatIconModule, CommonModule, MatButtonModule],
  templateUrl: './country-details.component.html',
  styleUrl: './country-details.component.scss',
})
export class CountryDetailsComponent {
  private _holidayService = inject(HolidayService);
  private _route = inject(ActivatedRoute);

  holidays$: Observable<Holiday[]>;
  year: number = new Date().getFullYear();
  code: string;

  ngOnInit() {
    this.code = this._route.snapshot.paramMap.get('countryCode')!;

    this.fetchHolidays();
  }

  fetchHolidays() {
    this.holidays$ = this._holidayService.getCountryHolidays(
      this.code,
      this.year,
    );
  }

  decrementYear() {
    if (this.year === 2020) return;

    this.year--;
    this.fetchHolidays();
  }

  incrementYear() {
    if (this.year === 2030) return;

    this.year++;
    this.fetchHolidays();
  }
}
