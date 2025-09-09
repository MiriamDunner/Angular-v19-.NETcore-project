
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { log } from 'console';

export interface ApartmentData {
  city: string;
  year: number;
  avgPrice3Rooms: number; 
}

@Injectable({
  providedIn: 'root'
})
export class ApartmentService {
  private baseUrl = 'https://localhost:7148/api/Apartment/average-prices';
  constructor(private http: HttpClient) {}
  

  getData(yearsBack: number=0): Observable<ApartmentData[]> {
    return this.http.get<ApartmentData[]>(`${this.baseUrl}/${yearsBack}`);
  }

  // פילטר לסינום עיר לפי מה שהמשתמש ביקש...
  filterByCity(data: ApartmentData[], city: string='ירושלים'): ApartmentData[] {
     console.log(city)
    return data.filter(d => d.city === city);
  }
  //פילטר לסינון שנה לפי מה שהמשתמש ביקש...
  filterByYear(data: ApartmentData[], year:number=0): ApartmentData[] {
   return data.filter(d => d.year === year);
 }
}
