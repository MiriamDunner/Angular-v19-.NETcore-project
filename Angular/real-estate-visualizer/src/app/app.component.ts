
// }
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { CityByYearComponent } from './components/city-by-year/city-by-year.component';
 import { YearByCityComponent } from './components/year-by-city/year-by-city.component';
 import { HomeComponent } from "./components/home/home.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CityByYearComponent, YearByCityComponent, HomeComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'real-estate-visualizer';
}


