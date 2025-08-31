import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Plus, Users, Calendar, Target, Gamepad2 } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { CreateProjectDialog } from './CreateProjectDialog';

interface Project {
  id: string;
  name: string;
  description: string;
  type: 'Action' | 'RPG' | 'Puzzle' | 'Strategy' | 'Adventure';
  status: 'Planning' | 'Development' | 'Testing' | 'Complete';
  progress: number;
  teamMembers: Array<{ name: string; role: string; avatar: string; email?: string }>;
  features: Array<{ name: string; completed: boolean; assignee?: string; priority: 'Low' | 'Medium' | 'High' }>;
  createdAt: string;
  color: string;
}

interface DashboardProps {
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  onOpenProject: (project: Project) => void;
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Space Odyssey',
    description: 'An epic space exploration game with procedural worlds',
    type: 'Adventure',
    status: 'Development',
    progress: 65,
    teamMembers: [
      { name: 'Alex', role: 'Developer', avatar: 'A' },
      { name: 'Sam', role: 'Designer', avatar: 'S' },
      { name: 'Jordan', role: 'Artist', avatar: 'J' }
    ],
    features: [
      { name: 'Ship Controls', completed: true, priority: 'High' },
      { name: 'Planet Generation', completed: true, priority: 'High' },
      { name: 'Combat System', completed: false, priority: 'Medium' },
      { name: 'Trading System', completed: false, priority: 'Low' }
    ],
    createdAt: '2024-01-15',
    color: 'from-blue-500 to-purple-600'
  },
  {
    id: '2',
    name: 'Dungeon Master',
    description: 'A classic dungeon crawler with modern mechanics',
    type: 'RPG',
    status: 'Planning',
    progress: 25,
    teamMembers: [
      { name: 'Riley', role: 'Game Designer', avatar: 'R' },
      { name: 'Casey', role: 'Programmer', avatar: 'C' }
    ],
    features: [
      { name: 'Character Classes', completed: true, priority: 'High' },
      { name: 'Inventory System', completed: false, priority: 'High' },
      { name: 'Skill Trees', completed: false, priority: 'Medium' },
      { name: 'Boss Battles', completed: false, priority: 'Medium' }
    ],
    createdAt: '2024-02-01',
    color: 'from-green-500 to-emerald-600'
  },
  {
    id: '3',
    name: 'Puzzle Paradise',
    description: 'Mind-bending puzzles with beautiful visuals',
    type: 'Puzzle',
    status: 'Testing',
    progress: 85,
    teamMembers: [
      { name: 'Morgan', role: 'Lead Developer', avatar: 'M' },
      { name: 'Taylor', role: 'UI Designer', avatar: 'T' }
    ],
    features: [
      { name: 'Level Editor', completed: true, priority: 'High' },
      { name: 'Hint System', completed: true, priority: 'Medium' },
      { name: 'Social Features', completed: false, priority: 'Low' },
      { name: 'Achievements', completed: true, priority: 'Medium' }
    ],
    createdAt: '2023-11-10',
    color: 'from-orange-500 to-red-600'
  }
];

export function Dashboard({ projects = mockProjects, setProjects, onOpenProject }: DashboardProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleCreateProject = (newProject: Omit<Project, 'id' | 'progress' | 'createdAt'>) => {
    const project: Project = {
      ...newProject,
      id: Date.now().toString(),
      progress: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProjects([...projects, project]);
    setIsCreateDialogOpen(false);
  };

  const statusCounts = {
    Planning: projects.filter(p => p.status === 'Planning').length,
    Development: projects.filter(p => p.status === 'Development').length,
    Testing: projects.filter(p => p.status === 'Testing').length,
    Complete: projects.filter(p => p.status === 'Complete').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
              <Gamepad2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-white text-3xl font-bold">Game Dev Hub</h1>
              <p className="text-slate-400">Create, collaborate, and build amazing games together</p>
            </div>
          </div>
          <Button 
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Target className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Planning</p>
                  <p className="text-white text-xl font-bold">{statusCounts.Planning}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Gamepad2 className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Development</p>
                  <p className="text-white text-xl font-bold">{statusCounts.Development}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/20 rounded-lg">
                  <Users className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Testing</p>
                  <p className="text-white text-xl font-bold">{statusCounts.Testing}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Calendar className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Complete</p>
                  <p className="text-white text-xl font-bold">{statusCounts.Complete}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenProject={onOpenProject} />
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gamepad2 className="w-12 h-12 text-slate-600" />
            </div>
            <h3 className="text-white text-xl mb-2">No projects yet</h3>
            <p className="text-slate-400 mb-6">Create your first game project to get started!</p>
            <Button 
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Project
            </Button>
          </div>
        )}
      </div>

      <CreateProjectDialog 
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
}