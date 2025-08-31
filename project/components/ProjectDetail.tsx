import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';
import { 
  ArrowLeft, 
  Plus, 
  Users, 
  CheckCircle, 
  Clock, 
  Target,
  Calendar,
  MessageSquare,
  Settings
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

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

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onUpdateProject: (project: Project) => void;
}

const priorityColors = {
  Low: 'bg-green-500/20 text-green-400',
  Medium: 'bg-yellow-500/20 text-yellow-400',
  High: 'bg-red-500/20 text-red-400'
};

export function ProjectDetail({ project, onBack, onUpdateProject }: ProjectDetailProps) {
  const [currentProject, setCurrentProject] = useState(project);
  const [newFeature, setNewFeature] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [isAddFeatureOpen, setIsAddFeatureOpen] = useState(false);
  const [isInviteMemberOpen, setIsInviteMemberOpen] = useState(false);

  const completedFeatures = currentProject.features.filter(f => f.completed).length;
  const totalFeatures = currentProject.features.length;
  const progressPercentage = totalFeatures > 0 ? Math.round((completedFeatures / totalFeatures) * 100) : 0;

  const handleFeatureToggle = (featureIndex: number) => {
    const updatedFeatures = currentProject.features.map((feature, index) => 
      index === featureIndex ? { ...feature, completed: !feature.completed } : feature
    );
    
    const updatedProject = { 
      ...currentProject, 
      features: updatedFeatures,
      progress: progressPercentage
    };
    
    setCurrentProject(updatedProject);
    onUpdateProject(updatedProject);
  };

  const handleAddFeature = () => {
    if (!newFeature.trim()) return;
    
    const updatedFeatures = [
      ...currentProject.features,
      { 
        name: newFeature.trim(), 
        completed: false, 
        priority: 'Medium' as const
      }
    ];
    
    const updatedProject = { 
      ...currentProject, 
      features: updatedFeatures 
    };
    
    setCurrentProject(updatedProject);
    onUpdateProject(updatedProject);
    setNewFeature('');
    setIsAddFeatureOpen(false);
  };

  const handleInviteMember = () => {
    if (!newMemberEmail.trim()) return;
    
    const name = newMemberEmail.split('@')[0];
    const updatedMembers = [
      ...currentProject.teamMembers,
      { 
        name: name.charAt(0).toUpperCase() + name.slice(1),
        role: 'Developer',
        avatar: name.charAt(0).toUpperCase(),
        email: newMemberEmail.trim()
      }
    ];
    
    const updatedProject = { 
      ...currentProject, 
      teamMembers: updatedMembers 
    };
    
    setCurrentProject(updatedProject);
    onUpdateProject(updatedProject);
    setNewMemberEmail('');
    setIsInviteMemberOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onBack}
            className="text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
        </div>

        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${currentProject.color} flex items-center justify-center`}>
              <div className="w-6 h-6 bg-white/20 rounded-full" />
            </div>
            <div>
              <h1 className="text-white text-3xl font-bold">{currentProject.name}</h1>
              <p className="text-slate-400">{currentProject.description}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="border-slate-600 text-slate-300">
                  {currentProject.type}
                </Badge>
                <Badge 
                  variant="outline" 
                  className={`${
                    currentProject.status === 'Planning' ? 'border-blue-500/50 text-blue-400' :
                    currentProject.status === 'Development' ? 'border-green-500/50 text-green-400' :
                    currentProject.status === 'Testing' ? 'border-orange-500/50 text-orange-400' :
                    'border-purple-500/50 text-purple-400'
                  }`}
                >
                  {currentProject.status}
                </Badge>
              </div>
            </div>
          </div>
          <Button 
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-800"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>

        {/* Progress Overview */}
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-purple-400" />
                  <span className="text-slate-400 text-sm">Overall Progress</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">{progressPercentage}%</span>
                    <span className="text-slate-400 text-sm">{completedFeatures}/{totalFeatures} features</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2 bg-slate-700" />
                </div>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-400 text-sm">Team Members</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium">{currentProject.teamMembers.length}</span>
                  <div className="flex items-center -space-x-1">
                    {currentProject.teamMembers.slice(0, 4).map((member, index) => (
                      <Avatar key={index} className="w-6 h-6 border-2 border-slate-800">
                        <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-green-400" />
                  <span className="text-slate-400 text-sm">Created</span>
                </div>
                <span className="text-white font-medium">{currentProject.createdAt}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="features" className="space-y-6">
          <TabsList className="bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="features" className="text-slate-400 data-[state=active]:text-white">
              Features & Tasks
            </TabsTrigger>
            <TabsTrigger value="team" className="text-slate-400 data-[state=active]:text-white">
              Team
            </TabsTrigger>
            <TabsTrigger value="discussion" className="text-slate-400 data-[state=active]:text-white">
              Discussion
            </TabsTrigger>
          </TabsList>

          <TabsContent value="features" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-white text-xl">Project Features</h2>
              <Dialog open={isAddFeatureOpen} onOpenChange={setIsAddFeatureOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Feature
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border-slate-700 text-white">
                  <DialogHeader>
                    <DialogTitle>Add New Feature</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="feature-name">Feature Name</Label>
                      <Input
                        id="feature-name"
                        placeholder="Enter feature name..."
                        value={newFeature}
                        onChange={(e) => setNewFeature(e.target.value)}
                        className="bg-slate-800 border-slate-600 text-white"
                      />
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button 
                        variant="outline" 
                        onClick={() => setIsAddFeatureOpen(false)}
                        className="border-slate-600 text-slate-300"
                      >
                        Cancel
                      </Button>
                      <Button onClick={handleAddFeature}>Add Feature</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-3">
              {currentProject.features.map((feature, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={feature.completed}
                        onCheckedChange={() => handleFeatureToggle(index)}
                        className="border-slate-500 data-[state=checked]:bg-purple-500 data-[state=checked]:border-purple-500"
                      />
                      <div className="flex-1">
                        <span className={`${feature.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                          {feature.name}
                        </span>
                      </div>
                      <Badge className={priorityColors[feature.priority || 'Medium']} variant="outline">
                        {feature.priority || 'Medium'}
                      </Badge>
                      {feature.assignee && (
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                            {feature.assignee.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-white text-xl">Team Members</h2>
              <Dialog open={isInviteMemberOpen} onOpenChange={setIsInviteMemberOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                    <Plus className="w-4 h-4 mr-2" />
                    Invite Member
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border-slate-700 text-white">
                  <DialogHeader>
                    <DialogTitle>Invite Team Member</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="member-email">Email Address</Label>
                      <Input
                        id="member-email"
                        placeholder="Enter email address..."
                        value={newMemberEmail}
                        onChange={(e) => setNewMemberEmail(e.target.value)}
                        className="bg-slate-800 border-slate-600 text-white"
                      />
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button 
                        variant="outline" 
                        onClick={() => setIsInviteMemberOpen(false)}
                        className="border-slate-600 text-slate-300"
                      >
                        Cancel
                      </Button>
                      <Button onClick={handleInviteMember}>Send Invite</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {currentProject.teamMembers.map((member, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-white font-medium">{member.name}</h3>
                        <p className="text-slate-400 text-sm">{member.role}</p>
                        {member.email && (
                          <p className="text-slate-500 text-sm">{member.email}</p>
                        )}
                      </div>
                      <Badge variant="outline" className="border-slate-600 text-slate-300">
                        {member.role}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="discussion" className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6 text-center">
                <MessageSquare className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-white text-lg mb-2">Team Discussion</h3>
                <p className="text-slate-400 mb-4">
                  Connect with your team members to discuss project progress, share ideas, and collaborate in real-time.
                </p>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                  Start Discussion
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}