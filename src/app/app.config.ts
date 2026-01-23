import {
  ApplicationConfig,
  importProvidersFrom,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

const DATE_FORMATS = {
  parse: {
    dateInput: 'DD-MM-YYYY', // Custom parse format
  },
  display: {
    dateInput: 'YYYY-MM-DD', // Custom display format
    monthYearLabel: 'M YY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'M YY',
  },
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch()),
    provideAnimationsAsync(),
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { subscriptSizing: 'dynamic' },
    },
    provideNativeDateAdapter({
      parse: {
        dateInput: 'DD-MM-YYYY', // Custom parse format
      },
      display: {
        dateInput: 'DD-MM-YYYY', // Custom display format
        monthYearLabel: 'MM YY',
        dateA11yLabel: 'LL',
        monthYearA11yLabel: 'MMMM YYYY',
      },
    }),
    importProvidersFrom([SweetAlert2Module.forRoot()]),
  ],
};
