import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Target } from 'lucide-react';
import { Project } from '../../types/project';

interface FeaturesTabProps {
  project: Project;
  onUpdateProject: (updates: Partial<Project>) => void;
}

const priorityColors = {
  Low: 'bg-green-500/20 text-green-400',
  Medium: 'bg-yellow-500/20 text-yellow-400',
  High: 'bg-red-500/20 text-red-400'
};

export function FeaturesTab({ project, onUpdateProject }: FeaturesTabProps) {
  const [isAddFeatureOpen, setIsAddFeatureOpen] = useState(false);
  const [newFeature, setNewFeature] = useState('');

  const handleFeatureToggle = (featureIndex: number) => {
    const updatedFeatures = project.features.map((feature, index) => 
      index === featureIndex ? { ...feature, completed: !feature.completed } : feature
    );
    onUpdateProject({ features: updatedFeatures });
  };

  const handleAddFeature = () => {
    if (!newFeature.trim()) return;
    
    const updatedFeatures = [
      ...project.features,
      { 
        name: newFeature.trim(), 
        completed: false, 
        priority: 'Medium' as const
      }
    ];
    
    onUpdateProject({ features: updatedFeatures });
    setNewFeature('');
    setIsAddFeatureOpen(false);
  };

  return (
    <div className="space-y-6">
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
        {project.features.map((feature, index) => (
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
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {project.features.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-12 text-center">
            <Target className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-white text-lg mb-2">No features yet</h3>
            <p className="text-slate-400 mb-6">Add your first feature to start tracking progress</p>
            <Button 
              onClick={() => setIsAddFeatureOpen(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Feature
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}