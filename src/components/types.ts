import { ReactNode } from 'react';

/**
 * スキルオブジェクトの型定義
 */
export interface Skill {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner';
  icon: ReactNode;
}

/**
 * プロジェクトオブジェクトの型定義
 */
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}