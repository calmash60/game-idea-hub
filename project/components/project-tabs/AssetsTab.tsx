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
  Upload, 
  Image, 
  Music, 
  Box, 
  Palette, 
  Play, 
  Download,
  Search,
  Filter,
  Trash2,
  Eye
} from 'lucide-react';
import { Project, Asset } from '../../types/project';

interface AssetsTabProps {
  project: Project;
  onUpdateProject: (updates: Partial<Project>) => void;
}

const assetTypeIcons = {
  Sprite: Image,
  Sound: Music,
  Model: Box,
  Texture: Palette,
  Animation: Play
};

const assetTypeColors = {
  Sprite: 'bg-blue-500/20 text-blue-400',
  Sound: 'bg-green-500/20 text-green-400',
  Model: 'bg-purple-500/20 text-purple-400',
  Texture: 'bg-orange-500/20 text-orange-400',
  Animation: 'bg-pink-500/20 text-pink-400'
};

export function AssetsTab({ project, onUpdateProject }: AssetsTabProps) {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [newAsset, setNewAsset] = useState({
    name: '',
    type: 'Sprite' as Asset['type'],
    description: '',
    tags: ''
  });

  const filteredAssets = project.assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || asset.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleUploadAsset = () => {
    if (!newAsset.name.trim()) return;

    const asset: Asset = {
      id: Date.now().toString(),
      name: newAsset.name.trim(),
      type: newAsset.type,
      description: newAsset.description.trim(),
      tags: newAsset.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      uploadedBy: 'You',
      uploadedAt: new Date().toISOString().split('T')[0],
      size: Math.floor(Math.random() * 5000 + 100) + 'KB' // Mock file size
    };

    onUpdateProject({
      assets: [...project.assets, asset]
    });

    setNewAsset({ name: '', type: 'Sprite', description: '', tags: '' });
    setIsUploadDialogOpen(false);
  };

  const handleDeleteAsset = (assetId: string) => {
    onUpdateProject({
      assets: project.assets.filter(asset => asset.id !== assetId)
    });
  };

  const assetTypeCounts = project.assets.reduce((counts, asset) => {
    counts[asset.type] = (counts[asset.type] || 0) + 1;
    return counts;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl">Asset Library</h2>
          <p className="text-slate-400 text-sm">Manage your game assets - sprites, sounds, models, and more</p>
        </div>
        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
              <Plus className="w-4 h-4 mr-2" />
              Upload Asset
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-700 text-white">
            <DialogHeader>
              <DialogTitle>Upload New Asset</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="asset-name">Asset Name</Label>
                <Input
                  id="asset-name"
                  placeholder="Enter asset name..."
                  value={newAsset.name}
                  onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label htmlFor="asset-type">Asset Type</Label>
                <Select value={newAsset.type} onValueChange={(value: Asset['type']) => setNewAsset({ ...newAsset, type: value })}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="Sprite">Sprite</SelectItem>
                    <SelectItem value="Sound">Sound</SelectItem>
                    <SelectItem value="Model">3D Model</SelectItem>
                    <SelectItem value="Texture">Texture</SelectItem>
                    <SelectItem value="Animation">Animation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="asset-description">Description</Label>
                <Textarea
                  id="asset-description"
                  placeholder="Describe this asset..."
                  value={newAsset.description}
                  onChange={(e) => setNewAsset({ ...newAsset, description: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label htmlFor="asset-tags">Tags (comma separated)</Label>
                <Input
                  id="asset-tags"
                  placeholder="character, enemy, animated..."
                  value={newAsset.tags}
                  onChange={(e) => setNewAsset({ ...newAsset, tags: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button 
                  variant="outline" 
                  onClick={() => setIsUploadDialogOpen(false)}
                  className="border-slate-600 text-slate-300"
                >
                  Cancel
                </Button>
                <Button onClick={handleUploadAsset}>Upload Asset</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Asset Type Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(assetTypeIcons).map(([type, Icon]) => (
          <Card key={type} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4 text-center">
              <Icon className="w-8 h-8 mx-auto mb-2 text-slate-400" />
              <p className="text-white font-medium">{assetTypeCounts[type] || 0}</p>
              <p className="text-slate-400 text-sm">{type}s</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-600 text-white"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48 bg-slate-800 border-slate-600 text-white">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-700">
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Sprite">Sprites</SelectItem>
            <SelectItem value="Sound">Sounds</SelectItem>
            <SelectItem value="Model">3D Models</SelectItem>
            <SelectItem value="Texture">Textures</SelectItem>
            <SelectItem value="Animation">Animations</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAssets.map((asset) => {
          const Icon = assetTypeIcons[asset.type];
          return (
            <Card key={asset.id} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${assetTypeColors[asset.type]}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <Badge className={assetTypeColors[asset.type]} variant="outline">
                      {asset.type}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteAsset(asset.id)}
                    className="text-slate-400 hover:text-red-400 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                
                <h3 className="text-white font-medium mb-1">{asset.name}</h3>
                {asset.description && (
                  <p className="text-slate-400 text-sm mb-2 line-clamp-2">{asset.description}</p>
                )}
                
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span>{asset.size}</span>
                  <span>{asset.uploadedAt}</span>
                </div>

                {asset.tags && asset.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {asset.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-slate-600 text-slate-400">
                        {tag}
                      </Badge>
                    ))}
                    {asset.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                        +{asset.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                )}

                <div className="flex gap-1">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    Preview
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredAssets.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-12 text-center">
            <Upload className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-white text-lg mb-2">No assets found</h3>
            <p className="text-slate-400 mb-6">
              {searchQuery || filterType !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Upload your first asset to get started'
              }
            </p>
            <Button 
              onClick={() => setIsUploadDialogOpen(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Upload Asset
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}