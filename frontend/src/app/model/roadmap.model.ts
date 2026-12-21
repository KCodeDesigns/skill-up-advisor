export interface RecommendedSkill {
  name: string;
  reason: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface WeeklyRoadmap {
  week: number;
  objective: string;
  topics: string[];
  exercises: string[];
  expectedOutcome: string;
}

export interface FinalProject {
  name: string;
  description: string;
  technologies: string[];
}

export interface Roadmap {
  careerGapAnalysis: string;
  recommendedSkills: RecommendedSkill[];
  weeklyRoadmap: WeeklyRoadmap[];
  finalProject: FinalProject;
  nextSteps: string[];
}
