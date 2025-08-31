export interface Project {
  id: string;
  name: string;
  description: string;
  type: 'Action' | 'RPG' | 'Puzzle' | 'Strategy' | 'Adventure';
  status: 'Planning' | 'Development' | 'Testing' | 'Complete';
  progress: number;
  teamMembers: Array<{ name: string; role: string; avatar: string; email?: string }>;
  features: Array<{ name: string; completed: boolean; assignee?: string; priority: 'Low' | 'Medium' | 'High' }>;
  assets: Array<{ id: string; name: string; type: 'Sprite' | 'Sound' | 'Model' | 'Texture' | 'Animation'; url?: string; size?: string; uploadedBy: string; uploadedAt: string }>;
  documentation: Array<{ id: string; title: string; content: string; category: 'Design' | 'Technical' | 'Art' | 'Audio'; lastModified: string; author: string }>;
  releases: Array<{ id: string; version: string; description: string; date: string; features: string[]; downloads?: number }>;
  feedback: Array<{ id: string; tester: string; rating: number; comments: string; category: 'Gameplay' | 'UI/UX' | 'Performance' | 'Bug'; date: string; status: 'Open' | 'Addressed' | 'Wont Fix' }>;
  codeSnippets: Array<{ id: string; title: string; description: string; language: string; code: string; tags: string[]; author: string; createdAt: string }>;
  analytics: {
    totalPlayTime: number;
    uniquePlayers: number;
    averageSession: number;
    retentionRate: number;
    crashRate: number;
  };
  createdAt: string;
  color: string;
}

export interface Asset {
  id: string;
  name: string;
  type: 'Sprite' | 'Sound' | 'Model' | 'Texture' | 'Animation';
  url?: string;
  size?: string;
  uploadedBy: string;
  uploadedAt: string;
  tags?: string[];
  description?: string;
}

export interface Documentation {
  id: string;
  title: string;
  content: string;
  category: 'Design' | 'Technical' | 'Art' | 'Audio';
  lastModified: string;
  author: string;
}

export interface Release {
  id: string;
  version: string;
  description: string;
  date: string;
  features: string[];
  downloads?: number;
  status: 'Draft' | 'Published' | 'Archived';
}

export interface Feedback {
  id: string;
  tester: string;
  rating: number;
  comments: string;
  category: 'Gameplay' | 'UI/UX' | 'Performance' | 'Bug';
  date: string;
  status: 'Open' | 'Addressed' | 'Wont Fix';
  severity?: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface CodeSnippet {
  id: string;
  title: string;
  description: string;
  language: string;
  code: string;
  tags: string[];
  author: string;
  createdAt: string;
  likes?: number;
}

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: 'Tutorial' | 'Article' | 'Video' | 'Template';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  url?: string;
  content?: string;
  author: string;
  rating: number;
  duration?: string;
}