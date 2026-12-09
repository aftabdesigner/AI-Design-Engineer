export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  points: string[];
};

export type SkillGroup = {
  title: string;
  /** Honest self-assessment shown next to the group. */
  level: string;
  items: string[];
};
