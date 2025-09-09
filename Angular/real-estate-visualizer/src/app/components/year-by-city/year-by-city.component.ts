import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import * as d3 from 'd3';
import { ApartmentService, ApartmentData } from '../../services/apartment.service';
import { NgFor } from '@angular/common';  
import { Router } from '@angular/router';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  standalone: true,
  selector: 'app-year-by-city',
  imports: [NgFor, NgxChartsModule,CommonModule],
  templateUrl: './year-by-city.component.html',
  styleUrl: './year-by-city.component.css'
})
export class YearByCityComponent {
  years: number[] = [];
   selectedYear:any;
  allData: ApartmentData[] = [];
  chartData: { name: string; value: number }[] = [];
  view: [number, number] = [1300, 600]; // גודל הגרף

  colorScheme: string = 'vivid'; 

  loading = false;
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
        this.years = [...new Set(data.map(d => d.year))];
        this.loading = false;
      },
      error: err => {
        console.error('API error:', err);
        this.loading = false;
      }
    });
    
  }
   showChart(year:number): void {
       this.selectedYear = year;
      const filtered = this.service.filterByYear(this.allData, year);
      const grouped = d3.groups(filtered, d => d.city).map(([city, entries]) => ({
        name: city.toString(),
        value: Math.round(d3.mean(entries, d => d.avgPrice3Rooms) || 0)
      }));
      this.chartData = grouped.sort((a, b) => +a.name - +b.name);
    }
}
