import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import * as d3 from 'd3';
import { ApartmentService, ApartmentData } from '../../services/apartment.service';
import { NgFor } from '@angular/common';  
import { Router } from '@angular/router';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-city-by-year',
  standalone: true,
  imports: [NgFor, NgxChartsModule,CommonModule],
  templateUrl: './city-by-year.component.html',
  styleUrls: ['./city-by-year.component.css']
})

export class CityByYearComponent implements OnInit {
  cities: string[] = [];
  selectedCity: string = '';
  allData: ApartmentData[] = [];
  chartData: { name: string; value: number }[] = [];

  view: [number, number] = [1100, 500]; // גודל הגרף

  colorScheme: string = 'vivid'; 

  loading = false;
  

  // constructor(private service: ApartmentService) {}
  
  
  constructor(private service: ApartmentService, private router: Router) {}

  // פונקציה למעבר לדף הבית
  goHome(): void {
    this.router.navigate(['/']);
  }


  ngOnInit(): void {
    this.loading = true;
    this.service.getData(10).subscribe({
      next: data => {
        this.allData = data;
        this.cities = [...new Set(data.map(d => d.city))];
        this.loading = false;
      },
      error: err => {
        console.error('API error:', err);
        this.loading = false;
      }
    });
  }

  showChart(city: string): void {
    this.selectedCity = city;
    const filtered = this.service.filterByCity(this.allData, city);
    const grouped = d3.groups(filtered, d => d.year).map(([year, entries]) => ({
      name: year.toString(),
      value: Math.round(d3.mean(entries, d => d.avgPrice3Rooms) || 0)
    }));
    this.chartData = grouped.sort((a, b) => +a.name - +b.name);
  }
  


}


