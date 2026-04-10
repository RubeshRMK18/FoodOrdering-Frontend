import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {FoodCreateDto, FoodResponseDto, FoodUpdateDto } from '../Models/Food';

@Injectable({
  providedIn: 'root',
})
export class FoodService {


  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7214/api/food'; 

  getAll(): Observable<FoodResponseDto[]> {
    return this.http.get<FoodResponseDto[]>(this.baseUrl);
  }

  getById(id: number): Observable<FoodResponseDto> {
    return this.http.get<FoodResponseDto>(`${this.baseUrl}/${id}`);
  }

  add(dto: FoodCreateDto): Observable<FoodResponseDto> {
    return this.http.post<FoodResponseDto>(this.baseUrl, dto);
  }

  update(dto: FoodUpdateDto): Observable<string> {
    return this.http.put<string>(this.baseUrl, dto);
  }

  delete(id: number): Observable<string> {
    return this.http.delete<string>(`${this.baseUrl}/${id}`);
  }
}
