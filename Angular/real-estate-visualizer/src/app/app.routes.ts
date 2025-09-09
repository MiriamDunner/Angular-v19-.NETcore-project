// // import { Routes } from '@angular/router';

// // export const routes: Routes = [];


// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { HomeComponent } from './components/home/home.component';
// import { YearByCityComponent } from './components/year-by-city/year-by-city.component';
// import { CityByYearComponent } from './components/city-by-year/city-by-year.component';
// import { ApartmentService } from './services/apartment.service';

// // const routes: Routes = [
// //   { path: '', component: HomeComponent },
// //   { path: 'year-by-city', component: YearByCityComponent },
// //   { path: 'city-by-year', component: CityByYearComponent },
// //   {path:'apartment.servies',component:ApartmentService},
// // ];
// export const routes: Routes = [
//   { path: '', component: HomeComponent },
//   { path: 'year-by-city', component: YearByCityComponent },
//   { path: 'city-by-year', component: CityByYearComponent },
//     // { path: 'apartment.servies', component: ApartmentService },
// ];

// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule]
// })
//  export class AppRoutingModule { }
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { YearByCityComponent } from './components/year-by-city/year-by-city.component';
import { CityByYearComponent } from './components/city-by-year/city-by-year.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'year-by-city',
    loadComponent: () => import('./components/year-by-city/year-by-city.component').then(m => m.YearByCityComponent)
  },
  {
    path: 'city-by-year',
    loadComponent: () => import('./components/city-by-year/city-by-year.component').then(m => m.CityByYearComponent)
  }
];
