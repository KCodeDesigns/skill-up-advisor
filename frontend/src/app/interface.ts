
export interface Experience {
  value: string;
  viewValue: string;
}

export const EXPERIENCES: Experience[] = [
  { value: 'beginner-0', viewValue: 'Beginner' },
  { value: 'intermediate-1', viewValue: 'Intermediate' },
  { value: 'advanced-2', viewValue: 'Advanced' },
];

export interface CareerGoal {
  value: string;
  viewValue: string;
}

export const CAREER_GOALS: CareerGoal[] = [
  { value: 'software-developer', viewValue: 'Software Developer' },
  { value: 'data-scientist', viewValue: 'Data Scientist' },
  { value: 'cloud-engineer', viewValue: 'Cloud Engineer' },
];