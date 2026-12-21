import { Component, signal } from '@angular/core';
import { Api } from '../../service/api';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CAREER_GOALS, CareerGoal, EXPERIENCES, Experience } from '../../interface';
import { UserProfile } from '../../model/user-profile.model';
import { AiService } from '../../service/ai-service';
import { CommonModule } from '@angular/common';
import { Roadmap } from '../../model/roadmap.model';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, MatToolbarModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatButtonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  skillsInput = '';
  interestsInput = '';
  backendResponse = signal('Loading...');
  readonly experiences: Experience[] = EXPERIENCES;
  readonly careerGoals: CareerGoal[] = CAREER_GOALS;
  roadmap: Roadmap | null = null;
  loading = signal(false);
   error = signal('');

  userProfile: UserProfile = {
    skills: [],
    interests: [],
    careerGoal: '',
    experienceLevel: 'beginner-0',
    weeklyStudyHours: 0,
  }

  constructor(private api: Api, private aiService: AiService) { }

  submitProfile() {

    if(!this.skillsInput.trim() || !this.interestsInput.trim() || !this.userProfile.careerGoal || !this.userProfile.experienceLevel || this.userProfile.weeklyStudyHours <= 0) {
      this.error.set('Please fill in all fields correctly.');
      return;
    }

    this.userProfile.skills = this.skillsInput.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0);
    this.userProfile.interests = this.interestsInput.split(',').map(interest => interest.trim()).filter(interest => interest.length > 0);
    this.userProfile.careerGoal
    this.userProfile.experienceLevel
    this.userProfile.weeklyStudyHours

    this.loading.set(true);
    this.aiService.generatePrompt(this.userProfile).subscribe({

      next: (res: any) => {
        this.loading.set(false);

        if(res.error) {
          this.error.set(res.error);
          return;
        }
        this.roadmap = res.roadmap;
      },

      error: (err) => {
        this.loading.set(false);

        if(err.error && err.error.status === 400 || err.error.status === 500) {
        this.error.set(err.error.message || 'An error occurred while generating the roadmap. Please try again later.');
      }
      else{
        this.error.set('An unexpected error occurred. Please try again later.');
      }
    }

    });

  }


  reset() {

    this.skillsInput = '';
    this.interestsInput = '';
    this.userProfile = {
      skills: [],
      interests: [],
      careerGoal: '',
      experienceLevel: 'beginner-0',
      weeklyStudyHours: 0,
    }
    this.roadmap = null;
    this.error.set ('');


  }

}
