import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { 
  Plus, 
  Code, 
  Copy, 
  Heart, 
  Search,
  Tag,
  User,
  Calendar,
  Trash2,
  Play
} from 'lucide-react';
import { Project, CodeSnippet } from '../../types/project';

interface CodeSnippetsTabProps {
  project: Project;
  onUpdateProject: (updates: Partial<Project>) => void;
}

const languageColors = {
  JavaScript: 'bg-yellow-500/20 text-yellow-400',
  TypeScript: 'bg-blue-500/20 text-blue-400',
  'C#': 'bg-green-500/20 text-green-400',
  Python: 'bg-blue-600/20 text-blue-300',
  'C++': 'bg-red-500/20 text-red-400',
  Lua: 'bg-purple-500/20 text-purple-400',
  GLSL: 'bg-orange-500/20 text-orange-400',
  JSON: 'bg-gray-500/20 text-gray-400'
};

export function CodeSnippetsTab({ project, onUpdateProject }: CodeSnippetsTabProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLanguage, setFilterLanguage] = useState<string>('all');
  const [newSnippet, setNewSnippet] = useState({
    title: '',
    description: '',
    language: 'JavaScript',
    code: '',
    tags: ''
  });

  const filteredSnippets = project.codeSnippets.filter(snippet => {
    const matchesSearch = snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         snippet.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         snippet.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLanguage = filterLanguage === 'all' || snippet.language === filterLanguage;
    return matchesSearch && matchesLanguage;
  });

  const handleCreateSnippet = () => {
    if (!newSnippet.title.trim() || !newSnippet.code.trim()) return;

    const snippet: CodeSnippet = {
      id: Date.now().toString(),
      title: newSnippet.title.trim(),
      description: newSnippet.description.trim(),
      language: newSnippet.language,
      code: newSnippet.code.trim(),
      tags: newSnippet.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      author: 'You',
      createdAt: new Date().toISOString().split('T')[0],
      likes: 0
    };

    onUpdateProject({
      codeSnippets: [...project.codeSnippets, snippet]
    });

    setNewSnippet({ title: '', description: '', language: 'JavaScript', code: '', tags: '' });
    setIsCreateDialogOpen(false);
  };

  const handleDeleteSnippet = (snippetId: string) => {
    onUpdateProject({
      codeSnippets: project.codeSnippets.filter(snippet => snippet.id !== snippetId)
    });
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    // You could add a toast notification here
  };

  const uniqueLanguages = [...new Set(project.codeSnippets.map(snippet => snippet.language))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl">Code Snippets</h2>
          <p className="text-slate-400 text-sm">Share and manage reusable code snippets for your game</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
              <Plus className="w-4 h-4 mr-2" />
              Add Snippet
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-3xl">
            <DialogHeader>
              <DialogTitle>Create Code Snippet</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="snippet-title">Snippet Title</Label>
                  <Input
                    id="snippet-title"
                    placeholder="Enter snippet title..."
                    value={newSnippet.title}
                    onChange={(e) => setNewSnippet({ ...newSnippet, title: e.target.value })}
                    className="bg-slate-800 border-slate-600 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="snippet-language">Language</Label>
                  <Select value={newSnippet.language} onValueChange={(value) => setNewSnippet({ ...newSnippet, language: value })}>
                    <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="JavaScript">JavaScript</SelectItem>
                      <SelectItem value="TypeScript">TypeScript</SelectItem>
                      <SelectItem value="C#">C#</SelectItem>
                      <SelectItem value="Python">Python</SelectItem>
                      <SelectItem value="C++">C++</SelectItem>
                      <SelectItem value="Lua">Lua</SelectItem>
                      <SelectItem value="GLSL">GLSL</SelectItem>
                      <SelectItem value="JSON">JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="snippet-description">Description</Label>
                <Input
                  id="snippet-description"
                  placeholder="Brief description of what this code does..."
                  value={newSnippet.description}
                  onChange={(e) => setNewSnippet({ ...newSnippet, description: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label htmlFor="snippet-code">Code</Label>
                <Textarea
                  id="snippet-code"
                  placeholder="Paste your code here..."
                  value={newSnippet.code}
                  onChange={(e) => setNewSnippet({ ...newSnippet, code: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white font-mono text-sm min-h-[200px]"
                />
              </div>
              <div>
                <Label htmlFor="snippet-tags">Tags (comma separated)</Label>
                <Input
                  id="snippet-tags"
                  placeholder="movement, player, utility..."
                  value={newSnippet.tags}
                  onChange={(e) => setNewSnippet({ ...newSnippet, tags: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button 
                  variant="outline" 
                  onClick={() => setIsCreateDialogOpen(false)}
                  className="border-slate-600 text-slate-300"
                >
                  Cancel
                </Button>
                <Button onClick={handleCreateSnippet}>Create Snippet</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search snippets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-600 text-white"
          />
        </div>
        <Select value={filterLanguage} onValueChange={setFilterLanguage}>
          <SelectTrigger className="w-48 bg-slate-800 border-slate-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-700">
            <SelectItem value="all">All Languages</SelectItem>
            {uniqueLanguages.map(language => (
              <SelectItem key={language} value={language}>{language}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Snippets List */}
      <div className="space-y-4">
        {filteredSnippets.map((snippet) => (
          <Card key={snippet.id} className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-white font-medium">{snippet.title}</h3>
                    <Badge 
                      className={languageColors[snippet.language as keyof typeof languageColors] || 'bg-gray-500/20 text-gray-400'} 
                      variant="outline"
                    >
                      {snippet.language}
                    </Badge>
                  </div>
                  {snippet.description && (
                    <p className="text-slate-400 text-sm mb-2">{snippet.description}</p>
                  )}
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {snippet.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {snippet.createdAt}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {snippet.likes || 0}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyCode(snippet.code)}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteSnippet(snippet.id)}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                <pre className="text-sm text-slate-300 overflow-x-auto">
                  <code>{snippet.code}</code>
                </pre>
              </div>
              {snippet.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {snippet.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs border-slate-600 text-slate-400">
                      <Tag className="w-2 h-2 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSnippets.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-12 text-center">
            <Code className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-white text-lg mb-2">No code snippets found</h3>
            <p className="text-slate-400 mb-6">
              {searchQuery || filterLanguage !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Create your first code snippet to start building a library'
              }
            </p>
            <Button 
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Snippet
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Popular Snippets Templates */}
      {project.codeSnippets.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Popular Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="border-slate-600 text-slate-300 hover:bg-slate-700 h-16 flex-col gap-1"
                onClick={() => {
                  setNewSnippet({
                    title: 'Player Movement Controller',
                    description: 'Basic 2D player movement with WASD controls',
                    language: 'JavaScript',
                    code: `// Player Movement Controller
class PlayerController {
  constructor(speed = 5) {
    this.speed = speed;
    this.velocity = { x: 0, y: 0 };
  }
  
  update(input) {
    this.velocity.x = 0;
    this.velocity.y = 0;
    
    if (input.left) this.velocity.x = -this.speed;
    if (input.right) this.velocity.x = this.speed;
    if (input.up) this.velocity.y = -this.speed;
    if (input.down) this.velocity.y = this.speed;
  }
}`,
                    tags: 'movement, player, controller'
                  });
                  setIsCreateDialogOpen(true);
                }}
              >
                <Play className="w-6 h-6" />
                Player Movement
              </Button>
              <Button 
                variant="outline" 
                className="border-slate-600 text-slate-300 hover:bg-slate-700 h-16 flex-col gap-1"
                onClick={() => {
                  setNewSnippet({
                    title: 'Game State Manager',
                    description: 'Simple state management for game scenes',
                    language: 'JavaScript',
                    code: `// Game State Manager
class GameStateManager {
  constructor() {
    this.states = new Map();
    this.currentState = null;
  }
  
  addState(name, state) {
    this.states.set(name, state);
  }
  
  changeState(name) {
    if (this.currentState) {
      this.currentState.exit();
    }
    this.currentState = this.states.get(name);
    if (this.currentState) {
      this.currentState.enter();
    }
  }
}`,
                    tags: 'state, manager, scenes'
                  });
                  setIsCreateDialogOpen(true);
                }}
              >
                <Code className="w-6 h-6" />
                State Manager
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}