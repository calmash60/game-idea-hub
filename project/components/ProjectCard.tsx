import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { MoreHorizontal, Users, CheckCircle, Clock, Play } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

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

interface ProjectCardProps {
  project: Project;
  onOpenProject: (project: Project) => void;
}

const statusColors = {
  Planning: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Development: 'bg-green-500/20 text-green-400 border-green-500/30',
  Testing: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Complete: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
};

const typeColors = {
  Action: 'bg-red-500/10 text-red-400',
  RPG: 'bg-emerald-500/10 text-emerald-400',
  Puzzle: 'bg-yellow-500/10 text-yellow-400',
  Strategy: 'bg-blue-500/10 text-blue-400',
  Adventure: 'bg-purple-500/10 text-purple-400'
};

export function ProjectCard({ project, onOpenProject }: ProjectCardProps) {
  const completedFeatures = project.features.filter(f => f.completed).length;
  const totalFeatures = project.features.length;

  return (
    <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-200 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${project.color}`} />
              <CardTitle className="text-white">{project.name}</CardTitle>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Badge className={typeColors[project.type]} variant="outline">
                {project.type}
              </Badge>
              <Badge className={statusColors[project.status]} variant="outline">
                {project.status}
              </Badge>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-slate-800 border-slate-700">
              <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700">
                Edit Project
              </DropdownMenuItem>
              <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700">
                Manage Team
              </DropdownMenuItem>
              <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700">
                View Analytics
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-slate-700">
                Archive Project
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Progress</span>
            <span className="text-white font-medium">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2 bg-slate-700">
            <div 
              className={`h-full bg-gradient-to-r ${project.color} transition-all duration-300`}
              style={{ width: `${project.progress}%` }}
            />
          </Progress>
        </div>

        {/* Features */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Features</span>
            <span className="text-white font-medium">{completedFeatures}/{totalFeatures}</span>
          </div>
          <div className="flex items-center gap-1">
            {project.features.slice(0, 4).map((feature, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  feature.completed 
                    ? 'bg-green-400' 
                    : 'bg-slate-600'
                }`}
                title={feature.name}
              />
            ))}
            {project.features.length > 4 && (
              <span className="text-slate-500 text-xs ml-1">+{project.features.length - 4}</span>
            )}
          </div>
        </div>

        {/* Team */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm">Team</span>
            <div className="flex items-center -space-x-2">
              {project.teamMembers.slice(0, 3).map((member, index) => (
                <Avatar key={index} className="w-6 h-6 border-2 border-slate-800">
                  <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
              {project.teamMembers.length > 3 && (
                <div className="w-6 h-6 rounded-full bg-slate-700 border-2 border-slate-800 flex items-center justify-center">
                  <span className="text-slate-400 text-xs">+{project.teamMembers.length - 3}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button 
            size="sm" 
            onClick={() => onOpenProject(project)}
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
          >
            <Play className="w-3 h-3 mr-2" />
            Open
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <Users className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}