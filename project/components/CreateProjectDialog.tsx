import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent } from './ui/card';
import { Gamepad2, Sword, Brain, Map, Zap } from 'lucide-react';

interface Project {
  name: string;
  description: string;
  type: 'Action' | 'RPG' | 'Puzzle' | 'Strategy' | 'Adventure';
  status: 'Planning' | 'Development' | 'Testing' | 'Complete';
  teamMembers: Array<{ name: string; role: string; avatar: string; email?: string }>;
  features: Array<{ name: string; completed: boolean; assignee?: string; priority: 'Low' | 'Medium' | 'High' }>;
  color: string;
}

interface CreateProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateProject: (project: Omit<Project, 'id' | 'progress' | 'createdAt'>) => void;
}

const gameTypes = [
  { value: 'Action', label: 'Action', icon: Zap, color: 'from-red-500 to-orange-500', description: 'Fast-paced games with combat and movement' },
  { value: 'RPG', label: 'RPG', icon: Sword, color: 'from-emerald-500 to-green-500', description: 'Role-playing games with character progression' },
  { value: 'Puzzle', label: 'Puzzle', icon: Brain, color: 'from-yellow-500 to-orange-500', description: 'Mind-bending challenges and brain teasers' },
  { value: 'Strategy', label: 'Strategy', icon: Map, color: 'from-blue-500 to-indigo-500', description: 'Tactical thinking and resource management' },
  { value: 'Adventure', label: 'Adventure', icon: Gamepad2, color: 'from-purple-500 to-pink-500', description: 'Story-driven exploration games' }
];

const projectTemplates = {
  Action: [
    { name: 'Player Movement', completed: false, priority: 'High' as const },
    { name: 'Combat System', completed: false, priority: 'High' as const },
    { name: 'Enemy AI', completed: false, priority: 'Medium' as const },
    { name: 'Level Design', completed: false, priority: 'Medium' as const }
  ],
  RPG: [
    { name: 'Character Classes', completed: false, priority: 'High' as const },
    { name: 'Inventory System', completed: false, priority: 'High' as const },
    { name: 'Skill Trees', completed: false, priority: 'Medium' as const },
    { name: 'Quest System', completed: false, priority: 'Medium' as const }
  ],
  Puzzle: [
    { name: 'Core Mechanics', completed: false, priority: 'High' as const },
    { name: 'Level Editor', completed: false, priority: 'Medium' as const },
    { name: 'Hint System', completed: false, priority: 'Low' as const },
    { name: 'Progression System', completed: false, priority: 'Medium' as const }
  ],
  Strategy: [
    { name: 'Resource Management', completed: false, priority: 'High' as const },
    { name: 'Unit Control', completed: false, priority: 'High' as const },
    { name: 'AI Opponents', completed: false, priority: 'Medium' as const },
    { name: 'Map Generation', completed: false, priority: 'Low' as const }
  ],
  Adventure: [
    { name: 'Story System', completed: false, priority: 'High' as const },
    { name: 'World Building', completed: false, priority: 'Medium' as const },
    { name: 'Character Dialogue', completed: false, priority: 'Medium' as const },
    { name: 'Exploration Mechanics', completed: false, priority: 'Low' as const }
  ]
};

export function CreateProjectDialog({ open, onOpenChange, onCreateProject }: CreateProjectDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedType, setSelectedType] = useState<'Action' | 'RPG' | 'Puzzle' | 'Strategy' | 'Adventure'>('Action');
  const [step, setStep] = useState<'details' | 'type'>('details');

  const handleCreate = () => {
    if (!name.trim() || !description.trim()) return;

    const selectedGameType = gameTypes.find(type => type.value === selectedType);
    
    const project: Omit<Project, 'id' | 'progress' | 'createdAt'> = {
      name: name.trim(),
      description: description.trim(),
      type: selectedType,
      status: 'Planning',
      teamMembers: [
        { name: 'You', role: 'Creator', avatar: 'Y' }
      ],
      features: projectTemplates[selectedType],
      color: selectedGameType?.color || 'from-purple-500 to-pink-500'
    };

    onCreateProject(project);
    
    // Reset form
    setName('');
    setDescription('');
    setSelectedType('Action');
    setStep('details');
  };

  const handleClose = () => {
    onOpenChange(false);
    setStep('details');
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Create New Game Project</DialogTitle>
          <DialogDescription className="text-slate-400">
            {step === 'details' 
              ? 'Set up your game project with basic information'
              : 'Choose a game type to get started with templates'
            }
          </DialogDescription>
        </DialogHeader>

        {step === 'details' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Project Name</Label>
              <Input
                id="name"
                placeholder="Enter your game name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your game concept..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400 min-h-[100px]"
              />
            </div>

            <div className="flex gap-3 justify-end">
              <Button 
                variant="outline" 
                onClick={handleClose}
                className="border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </Button>
              <Button 
                onClick={() => setStep('type')}
                disabled={!name.trim() || !description.trim()}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
              >
                Next: Choose Type
              </Button>
            </div>
          </div>
        )}

        {step === 'type' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-3">
              {gameTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <Card 
                    key={type.value}
                    className={`cursor-pointer transition-all border-2 ${
                      selectedType === type.value 
                        ? 'border-purple-500 bg-slate-800/70' 
                        : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                    }`}
                    onClick={() => setSelectedType(type.value as any)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-r ${type.color}`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white font-medium">{type.label}</h3>
                          <p className="text-slate-400 text-sm">{type.description}</p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          selectedType === type.value 
                            ? 'border-purple-500 bg-purple-500' 
                            : 'border-slate-600'
                        }`} />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="flex gap-3 justify-end">
              <Button 
                variant="outline" 
                onClick={() => setStep('details')}
                className="border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                Back
              </Button>
              <Button 
                onClick={handleCreate}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
              >
                Create Project
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}