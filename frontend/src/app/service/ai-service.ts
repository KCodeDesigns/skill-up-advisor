import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserProfile } from '../model/user-profile.model';

@Injectable({
  providedIn: 'root',
})
export class AiService {

  private readonly apiUrl = "http://localhost:5000/api/ai";

  constructor( private http:HttpClient) { }

  askAI(prompt: string) : Observable<any> {
    

    return this.http.post(this.apiUrl+'/ask', { prompt });

  }

  generatePrompt(userProfile: UserProfile): Observable<any>{

    return this.http.post(this.apiUrl + '/roadmap', userProfile);

  }
}
