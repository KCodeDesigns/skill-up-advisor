import { Component, signal } from '@angular/core';
import {Api} from '../../service/api';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CAREER_GOALS, CareerGoal, EXPERIENCES, Experience } from '../../interface';
import { UserProfile } from '../../model/user-profile.model';
import {AiService} from '../../service/ai-service';
import  {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [MatToolbarModule, MatFormFieldModule, 
    MatInputModule, MatSelectModule, MatButtonModule, FormsModule, JsonPipe],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  skillsInput = '';
  interestsInput = '';
  backendResponse = signal('Loading...');
  readonly experiences: Experience[] = EXPERIENCES;
  readonly careerGoals: CareerGoal[] = CAREER_GOALS;
  roadmap: any = {};

  userProfile: UserProfile = {
    skills: [],
    interests: [],
    careerGoal: '',
    experienceLevel: 'beginner-0',
    weeklyStudyHours: 0,
  }

  constructor(private api:Api, private aiService: AiService){}

  ngOnInit(){

    //backend health check
    // this.api.healthCheck().subscribe({
    //   next:(res:any)=>{
    //     console.log(res);
    //     this.backendResponse.set(res.message);
    //   },
    //   error:(err)=>{
    //     console.log(err);
    //   }
    // });

  }

  submitProfile(){
    debugger;

    this.userProfile.skills = this.skillsInput.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0);
    this.userProfile.interests = this.interestsInput.split(',').map(interest => interest.trim()).filter(interest => interest.length > 0);
    this.userProfile.careerGoal 
    this.userProfile.experienceLevel 
    this.userProfile.weeklyStudyHours

    console.log('User Profile:', this.userProfile);

    this.aiService.generatePrompt(this.userProfile).subscribe({

      next:(res: any)=>{
       this.roadmap = res.roadmap;
       console.log('Roadmap:', this.roadmap);
      },

      error:(err)=>{
        console.log(err);
      }

    });

  }

  reset(){


  }

}
