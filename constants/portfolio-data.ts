import type MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import type { ImageSourcePropType } from 'react-native';

export type SkillIconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export interface Skill {
  id: string;
  name: string;
  icon: SkillIconName;
}

export interface Certification {
  id: string;
  name: string;
  image: ImageSourcePropType;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  url: string;
  images: ImageSourcePropType[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
}

export const profile = {
  name: 'Felman I. Eleponga',
  tagline: 'Penny wise, code-wise.',
  bio:
    "Hey, I'm Felman — a 3rd year BSIT student majoring in Business Analytics at Batangas State University ARASOF Nasugbu. I like turning ideas into working apps, from building Doon, a smart activity tracker and recommendation system, to contributing to Valorix, a gamified loyalty rewards platform. I'm certified in IT Specialist - Data Analytics and IT Specialist - Databases, and I'm always leveling up — penny wise, code-wise.",
};

export const skills: Skill[] = [
  { id: 'skill-php', name: 'PHP', icon: 'language-php' },
  { id: 'skill-javascript', name: 'JavaScript', icon: 'language-javascript' },
  { id: 'skill-html', name: 'HTML', icon: 'language-html5' },
  { id: 'skill-mysql', name: 'MySQL', icon: 'database' },
  { id: 'skill-laravel', name: 'Laravel', icon: 'laravel' },
  { id: 'skill-react', name: 'React', icon: 'react' },
  { id: 'skill-java', name: 'Java', icon: 'language-java' },
  { id: 'skill-cpp', name: 'C++', icon: 'language-cpp' },
];

export const certifications: Certification[] = [
  {
    id: 'cert-data-analytics',
    name: 'Information Technology Specialist in Data Analytics',
    image: require('../assets/images/certifications/DataAnalyticsCertificate.png'),
  },
  {
    id: 'cert-databases',
    name: 'Information Technology Specialist in Databases',
    image: require('../assets/images/certifications/DatabaseCertificate.png'),
  },
];

export const projects: Project[] = [
  {
    id: 'project-doon',
    title: 'Doon',
    description:
      'A smart regional activity tracker and recommendation system that helps users discover activities tailored to their area.',
    techStack: ['PHP', 'JavaScript', 'HTML'],
    url: 'https://doon-app.com',
    images: [require('../assets/images/doon-screenshot/doon-screenshot.png')],
  },
  {
    id: 'project-valorix',
    title: "Valorix (Riders Choice Rewards System)",
    description:
      'Contributed to a gamified loyalty rewards platform — customers earn 10 points per purchase, with Valorant-style competitive ranks unlocking tiered discounts.',
    techStack: ['PHP', 'JavaScript', 'MySQL'],
    url: 'https://riderschoice.mllsys.com',
    images: [require('../assets/images/riderschoice-screenshot/riderschoice-screenshot.png')],
  },
];

export const contactInfo: ContactInfo = {
  email: 'felmaneleponga0030@gmail.com',
  phone: '09618315368',
  github: 'https://github.com/felman3',
};
