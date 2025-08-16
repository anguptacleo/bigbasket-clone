import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import 'bootstrap/dist/css/bootstrap.min.css';


import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes'; // <-- Import your routes here

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes) // <-- Now routes is defined
  ]
}).catch(err => console.error(err));
