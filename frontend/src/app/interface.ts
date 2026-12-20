
export interface Experience {
  value: string;
  viewValue: string;
}

export const EXPERIENCES: Experience[] = [
  { value: 'Beginner', viewValue: 'Beginner' },
  { value: 'Intermediate', viewValue: 'Intermediate' },
  { value: 'Advanced', viewValue: 'Advanced' },
];

export interface CareerGoal {
  value: string;
  viewValue: string;
}

export const CAREER_GOALS: CareerGoal[] = [
  { value: 'senior-software-developer', viewValue: 'Senior Software Developer' },
  { value: 'data-scientist', viewValue: 'Data Scientist' },
  { value: 'cloud-engineer', viewValue: 'Cloud Engineer' },
];