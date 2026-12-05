import { Component, signal } from '@angular/core';
import {Api} from '../../service/api';
import { JsonPipe } from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { CAREER_GOALS, CareerGoal, EXPERIENCES, Experience } from '../../interface';

@Component({
  selector: 'app-profile',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  backendResponse = signal('Loading...');
  readonly experiences: Experience[] = EXPERIENCES;
  readonly careerGoals: CareerGoal[] = CAREER_GOALS;

  constructor(private api:Api){}

  ngOnInit(){

    this.api.healthCheck().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.backendResponse.set(res.message);
      },
      error:(err)=>{
        console.log(err);
      }
    });

  }

}
