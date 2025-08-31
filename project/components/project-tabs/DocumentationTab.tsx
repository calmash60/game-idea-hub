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
  BookOpen, 
  FileText, 
  Wrench, 
  Palette, 
  Music, 
  Search,
  Edit,
  Trash2,
  Calendar,
  User
} from 'lucide-react';
import { Project, Documentation } from '../../types/project';

interface DocumentationTabProps {
  project: Project;
  onUpdateProject: (updates: Partial<Project>) => void;
}

const docCategoryIcons = {
  Design: BookOpen,
  Technical: Wrench,
  Art: Palette,
  Audio: Music
};

const docCategoryColors = {
  Design: 'bg-blue-500/20 text-blue-400',
  Technical: 'bg-green-500/20 text-green-400',
  Art: 'bg-purple-500/20 text-purple-400',
  Audio: 'bg-orange-500/20 text-orange-400'
};

export function DocumentationTab({ project, onUpdateProject }: DocumentationTabProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [newDoc, setNewDoc] = useState({
    title: '',
    category: 'Design' as Documentation['category'],
    content: ''
  });

  const filteredDocs = project.documentation.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || doc.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateDoc = () => {
    if (!newDoc.title.trim() || !newDoc.content.trim()) return;

    const doc: Documentation = {
      id: Date.now().toString(),
      title: newDoc.title.trim(),
      category: newDoc.category,
      content: newDoc.content.trim(),
      author: 'You',
      lastModified: new Date().toISOString().split('T')[0]
    };

    onUpdateProject({
      documentation: [...project.documentation, doc]
    });

    setNewDoc({ title: '', category: 'Design', content: '' });
    setIsCreateDialogOpen(false);
  };

  const handleDeleteDoc = (docId: string) => {
    onUpdateProject({
      documentation: project.documentation.filter(doc => doc.id !== docId)
    });
  };

  const docCategoryCounts = project.documentation.reduce((counts, doc) => {
    counts[doc.category] = (counts[doc.category] || 0) + 1;
    return counts;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl">Documentation</h2>
          <p className="text-slate-400 text-sm">Manage your game design documents, technical specs, and guides</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
              <Plus className="w-4 h-4 mr-2" />
              Create Document
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Document</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="doc-title">Document Title</Label>
                <Input
                  id="doc-title"
                  placeholder="Enter document title..."
                  value={newDoc.title}
                  onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label htmlFor="doc-category">Category</Label>
                <Select value={newDoc.category} onValueChange={(value: Documentation['category']) => setNewDoc({ ...newDoc, category: value })}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="Design">Game Design</SelectItem>
                    <SelectItem value="Technical">Technical</SelectItem>
                    <SelectItem value="Art">Art Direction</SelectItem>
                    <SelectItem value="Audio">Audio Design</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="doc-content">Content</Label>
                <Textarea
                  id="doc-content"
                  placeholder="Write your document content here..."
                  value={newDoc.content}
                  onChange={(e) => setNewDoc({ ...newDoc, content: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white min-h-[200px]"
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
                <Button onClick={handleCreateDoc}>Create Document</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Category Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(docCategoryIcons).map(([category, Icon]) => (
          <Card key={category} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4 text-center">
              <Icon className="w-8 h-8 mx-auto mb-2 text-slate-400" />
              <p className="text-white font-medium">{docCategoryCounts[category] || 0}</p>
              <p className="text-slate-400 text-sm">{category}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-600 text-white"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-48 bg-slate-800 border-slate-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-700">
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Design">Game Design</SelectItem>
            <SelectItem value="Technical">Technical</SelectItem>
            <SelectItem value="Art">Art Direction</SelectItem>
            <SelectItem value="Audio">Audio Design</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Documents List */}
      <div className="space-y-4">
        {filteredDocs.map((doc) => {
          const Icon = docCategoryIcons[doc.category];
          return (
            <Card key={doc.id} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`p-3 rounded-lg ${docCategoryColors[doc.category]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-white font-medium">{doc.title}</h3>
                        <Badge className={docCategoryColors[doc.category]} variant="outline">
                          {doc.category}
                        </Badge>
                      </div>
                      <p className="text-slate-400 text-sm mb-3 line-clamp-2">
                        {doc.content.substring(0, 150)}...
                      </p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {doc.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {doc.lastModified}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteDoc(doc.id)}
                      className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredDocs.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-12 text-center">
            <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-white text-lg mb-2">No documentation found</h3>
            <p className="text-slate-400 mb-6">
              {searchQuery || filterCategory !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Create your first document to start documenting your game'
              }
            </p>
            <Button 
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Document
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Templates */}
      {project.documentation.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Document Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="border-slate-600 text-slate-300 hover:bg-slate-700 h-16 flex-col gap-1"
                onClick={() => {
                  setNewDoc({
                    title: 'Game Design Document',
                    category: 'Design',
                    content: '# Game Design Document\n\n## Game Overview\n- Genre:\n- Platform:\n- Target Audience:\n\n## Core Mechanics\n\n## Art Direction\n\n## Technical Requirements'
                  });
                  setIsCreateDialogOpen(true);
                }}
              >
                <BookOpen className="w-6 h-6" />
                Game Design Document
              </Button>
              <Button 
                variant="outline" 
                className="border-slate-600 text-slate-300 hover:bg-slate-700 h-16 flex-col gap-1"
                onClick={() => {
                  setNewDoc({
                    title: 'Technical Specification',
                    category: 'Technical',
                    content: '# Technical Specification\n\n## Architecture Overview\n\n## System Requirements\n\n## Performance Targets\n\n## Dependencies\n\n## Deployment Strategy'
                  });
                  setIsCreateDialogOpen(true);
                }}
              >
                <Wrench className="w-6 h-6" />
                Technical Spec
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}