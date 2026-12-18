export type ExtraInfo = {
  value: string;
  icon: React.ElementType;
  href?: string;
};

export type userExtraInfo = {
  status?: ExtraInfo;
  birthDate?: ExtraInfo;
  email: ExtraInfo;
  phone: ExtraInfo;
  location: ExtraInfo;
};

export type UserInfo = {
  name: string;
  profession: string;
  urlPic: string;
  resume: string;
  extraInfo: userExtraInfo;
};

export type SocialMedia = {
  label: string;
  link: string;
  icon: React.ElementType;
}[];

export type HardSkillGroup = {
  category: string;
  items: string[];
};

export type HardSkill = HardSkillGroup[];

export type Experiences = {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}[];

export type EducationStatus = "complete" | "incomplete" | "studying";

export type Education = {
  course: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  complete: EducationStatus;
};

export type Course = {
  course: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  complete: EducationStatus;
};

export type Language = {
  language: string;
  level: string;
  detail?: string;
};

export type Languages = Language[];
