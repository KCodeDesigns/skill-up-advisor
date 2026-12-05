import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Api {

  constructor(private http:HttpClient){}

  private baseUrl = "http://localhost:5000/api";

  healthCheck(){
    return this.http.get(`${this.baseUrl}/health`);
  }


}
