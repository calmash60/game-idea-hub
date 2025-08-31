import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ProjectDetail } from './components/ProjectDetail';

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

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'project'>('dashboard');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
    setCurrentView('project');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedProject(null);
  };

  const handleUpdateProject = (updatedProject: Project) => {
    setProjects(prevProjects => 
      prevProjects.map(project => 
        project.id === updatedProject.id ? updatedProject : project
      )
    );
    setSelectedProject(updatedProject);
  };

  if (currentView === 'project' && selectedProject) {
    return (
      <ProjectDetail
        project={selectedProject}
        onBack={handleBackToDashboard}
        onUpdateProject={handleUpdateProject}
      />
    );
  }

  return (
    <Dashboard 
      projects={projects}
      setProjects={setProjects}
      onOpenProject={handleOpenProject}
    />
  );
}