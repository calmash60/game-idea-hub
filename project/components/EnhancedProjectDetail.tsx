import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Users, 
  Target,
  Calendar,
  Settings,
  FileText,
  Image,
  Music,
  Code,
  Star,
  BarChart3,
  Package,
  MessageSquare,
  BookOpen,
  Lightbulb
} from 'lucide-react';
import { Project } from '../types/project';
import { FeaturesTab } from './project-tabs/FeaturesTab';
import { AssetsTab } from './project-tabs/AssetsTab';
import { DocumentationTab } from './project-tabs/DocumentationTab';
import { ReleasesTab } from './project-tabs/ReleasesTab';
import { FeedbackTab } from './project-tabs/FeedbackTab';
import { CodeSnippetsTab } from './project-tabs/CodeSnippetsTab';
import { AnalyticsTab } from './project-tabs/AnalyticsTab';
import { TeamTab } from './project-tabs/TeamTab';

interface EnhancedProjectDetailProps {
  project: Project;
  onBack: () => void;
  onUpdateProject: (project: Project) => void;
}

export function EnhancedProjectDetail({ project, onBack, onUpdateProject }: EnhancedProjectDetailProps) {
  const [currentProject, setCurrentProject] = useState(project);
  const [activeTab, setActiveTab] = useState('overview');

  const completedFeatures = currentProject.features.filter(f => f.completed).length;
  const totalFeatures = currentProject.features.length;
  const progressPercentage = totalFeatures > 0 ? Math.round((completedFeatures / totalFeatures) * 100) : 0;

  const updateProject = (updates: Partial<Project>) => {
    const updatedProject = { ...currentProject, ...updates };
    setCurrentProject(updatedProject);
    onUpdateProject(updatedProject);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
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

        {/* Project Header */}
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

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-purple-400" />
                <div>
                  <p className="text-slate-400 text-sm">Progress</p>
                  <p className="text-white font-medium">{progressPercentage}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-slate-400 text-sm">Team</p>
                  <p className="text-white font-medium">{currentProject.teamMembers.length} members</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-slate-400 text-sm">Assets</p>
                  <p className="text-white font-medium">{currentProject.assets.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-orange-400" />
                <div>
                  <p className="text-slate-400 text-sm">Releases</p>
                  <p className="text-white font-medium">{currentProject.releases.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-800/50 border border-slate-700 p-1">
            <TabsTrigger value="overview" className="text-slate-400 data-[state=active]:text-white">
              <Target className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="features" className="text-slate-400 data-[state=active]:text-white">
              <FileText className="w-4 h-4 mr-2" />
              Features
            </TabsTrigger>
            <TabsTrigger value="assets" className="text-slate-400 data-[state=active]:text-white">
              <Image className="w-4 h-4 mr-2" />
              Assets
            </TabsTrigger>
            <TabsTrigger value="docs" className="text-slate-400 data-[state=active]:text-white">
              <BookOpen className="w-4 h-4 mr-2" />
              Docs
            </TabsTrigger>
            <TabsTrigger value="code" className="text-slate-400 data-[state=active]:text-white">
              <Code className="w-4 h-4 mr-2" />
              Code
            </TabsTrigger>
            <TabsTrigger value="releases" className="text-slate-400 data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              Releases
            </TabsTrigger>
            <TabsTrigger value="feedback" className="text-slate-400 data-[state=active]:text-white">
              <MessageSquare className="w-4 h-4 mr-2" />
              Feedback
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-slate-400 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="team" className="text-slate-400 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Team
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Progress Overview */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Project Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400">Features Completed</span>
                      <span className="text-white">{completedFeatures}/{totalFeatures}</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2 bg-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Assets</p>
                      <p className="text-white font-medium">{currentProject.assets.length} files</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Documentation</p>
                      <p className="text-white font-medium">{currentProject.documentation.length} docs</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-slate-300">New feature completed</span>
                      <span className="text-slate-500 ml-auto">2h ago</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-slate-300">Asset uploaded</span>
                      <span className="text-slate-500 ml-auto">4h ago</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-slate-300">Team member invited</span>
                      <span className="text-slate-500 ml-auto">1d ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 h-20 flex-col gap-2"
                    onClick={() => setActiveTab('features')}
                  >
                    <FileText className="w-6 h-6" />
                    Add Feature
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 h-20 flex-col gap-2"
                    onClick={() => setActiveTab('assets')}
                  >
                    <Image className="w-6 h-6" />
                    Upload Asset
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 h-20 flex-col gap-2"
                    onClick={() => setActiveTab('team')}
                  >
                    <Users className="w-6 h-6" />
                    Invite Member
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 h-20 flex-col gap-2"
                    onClick={() => setActiveTab('releases')}
                  >
                    <Package className="w-6 h-6" />
                    Create Release
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features">
            <FeaturesTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>

          <TabsContent value="assets">
            <AssetsTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>

          <TabsContent value="docs">
            <DocumentationTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>

          <TabsContent value="code">
            <CodeSnippetsTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>

          <TabsContent value="releases">
            <ReleasesTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>

          <TabsContent value="feedback">
            <FeedbackTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>

          <TabsContent value="team">
            <TeamTab project={currentProject} onUpdateProject={updateProject} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}