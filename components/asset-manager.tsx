"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, File, Image, Video, Music, Archive, Trash2, Download, Eye } from 'lucide-react';

interface Asset {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio' | 'document' | 'archive';
  size: number;
  contentType: string;
  etag: string;
  ttl: number;
  uploadedAt: Date;
  hits: number;
  lastAccessed: Date;
}

export function AssetManager() {
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: 'img_1234',
      name: 'hero-banner.jpg',
      type: 'image',
      size: 204800,
      contentType: 'image/jpeg',
      etag: 'abc123def456',
      ttl: 3600,
      uploadedAt: new Date('2024-01-15T10:30:00Z'),
      hits: 1250,
      lastAccessed: new Date('2024-01-15T14:22:00Z')
    },
    {
      id: 'vid_5678',
      name: 'product-demo.mp4',
      type: 'video',
      size: 15728640,
      contentType: 'video/mp4',
      etag: 'ghi789jkl012',
      ttl: 7200,
      uploadedAt: new Date('2024-01-15T09:15:00Z'),
      hits: 89,
      lastAccessed: new Date('2024-01-15T13:45:00Z')
    },
    {
      id: 'css_9012',
      name: 'styles.css',
      type: 'document',
      size: 51200,
      contentType: 'text/css',
      etag: 'mno345pqr678',
      ttl: 86400,
      uploadedAt: new Date('2024-01-15T08:00:00Z'),
      hits: 2340,
      lastAccessed: new Date('2024-01-15T14:20:00Z')
    },
    {
      id: 'js_3456',
      name: 'app.bundle.js',
      type: 'document',
      size: 307200,
      contentType: 'application/javascript',
      etag: 'stu901vwx234',
      ttl: 86400,
      uploadedAt: new Date('2024-01-15T08:00:00Z'),
      hits: 2340,
      lastAccessed: new Date('2024-01-15T14:21:00Z')
    }
  ]);

  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string, contentType: string) => {
    if (type === 'image') return <Image className="w-4 h-4" />;
    if (type === 'video') return <Video className="w-4 h-4" />;
    if (type === 'audio') return <Music className="w-4 h-4" />;
    if (type === 'archive') return <Archive className="w-4 h-4" />;
    return <File className="w-4 h-4" />;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'image': return 'bg-green-600';
      case 'video': return 'bg-purple-600';
      case 'audio': return 'bg-pink-600';
      case 'document': return 'bg-blue-600';
      case 'archive': return 'bg-orange-600';
      default: return 'bg-gray-600';
    }
  };

  const handleFileUpload = async () => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const totalAssets = assets.length;
  const totalSize = assets.reduce((sum, asset) => sum + asset.size, 0);
  const totalHits = assets.reduce((sum, asset) => sum + asset.hits, 0);
  const assetTypes = assets.reduce((acc, asset) => {
    acc[asset.type] = (acc[asset.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Assets</p>
                <p className="text-2xl font-bold text-white">{totalAssets}</p>
              </div>
              <File className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Size</p>
                <p className="text-2xl font-bold text-white">{formatBytes(totalSize)}</p>
              </div>
              <Archive className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Requests</p>
                <p className="text-2xl font-bold text-white">{totalHits.toLocaleString()}</p>
              </div>
              <Eye className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Cache Efficiency</p>
                <p className="text-2xl font-bold text-white">87.3%</p>
              </div>
              <Badge className="bg-green-600">Optimal</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="upload" className="space-y-4">
        <TabsList className="bg-slate-700/50 border border-slate-600">
          <TabsTrigger value="upload">Upload Assets</TabsTrigger>
          <TabsTrigger value="manage">Manage Assets</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="upload">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Upload className="w-5 h-5" />
                <span>Upload Assets</span>
              </CardTitle>
              <CardDescription>
                Upload assets to your CDN origin server for distribution across edge nodes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Upload Zone */}
              <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-white text-lg mb-2">Drop files here or click to upload</p>
                <p className="text-slate-400 text-sm mb-4">Supports images, videos, CSS, JS, and other static assets</p>
                <Button className="bg-blue-600 hover:bg-blue-700">Choose Files</Button>
              </div>

              {/* Upload Progress */}
              {isUploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white">Uploading assets...</span>
                    <span className="text-slate-400">{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-2" />
                </div>
              )}

              {/* Upload Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">Default TTL (seconds)</Label>
                  <Input
                    type="number"
                    defaultValue="3600"
                    className="mt-1 bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div>
                  <Label className="text-white">Cache Policy</Label>
                  <select className="w-full mt-1 bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2">
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                    <option value="no-cache">No Cache</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline" className="border-slate-600 text-white">
                  Cancel
                </Button>
                <Button onClick={handleFileUpload} className="bg-blue-600 hover:bg-blue-700">
                  Start Upload
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manage">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Asset Management</CardTitle>
              <CardDescription>
                View and manage all assets in your CDN
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Search and Filters */}
                <div className="flex space-x-4">
                  <Input
                    placeholder="Search assets..."
                    className="flex-1 bg-slate-700 border-slate-600 text-white"
                  />
                  <select className="bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2">
                    <option value="">All Types</option>
                    <option value="image">Images</option>
                    <option value="video">Videos</option>
                    <option value="document">Documents</option>
                  </select>
                </div>

                {/* Asset List */}
                <div className="space-y-3">
                  {assets.map((asset) => (
                    <Card key={asset.id} className="bg-slate-700/50 border-slate-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded ${getTypeColor(asset.type)}`}>
                              {getFileIcon(asset.type, asset.contentType)}
                            </div>
                            <div>
                              <h3 className="font-medium text-white">{asset.name}</h3>
                              <p className="text-sm text-slate-400">
                                {formatBytes(asset.size)} • {asset.contentType}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <p className="text-sm text-white">{asset.hits.toLocaleString()} hits</p>
                              <p className="text-xs text-slate-400">
                                TTL: {asset.ttl}s
                              </p>
                            </div>

                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline" className="border-slate-500 text-white">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-slate-500 text-white">
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="destructive">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                          <span>Uploaded: {asset.uploadedAt.toLocaleDateString()}</span>
                          <span>Last accessed: {asset.lastAccessed.toLocaleTimeString()}</span>
                          <Badge variant="outline" className="text-xs">
                            {asset.etag.substring(0, 8)}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Asset Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(assetTypes).map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded ${getTypeColor(type)}`}></div>
                        <span className="text-white capitalize">{type}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-slate-400">{count} files</span>
                        <Progress value={(count / totalAssets) * 100} className="w-20 h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Top Requested Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assets
                    .sort((a, b) => b.hits - a.hits)
                    .slice(0, 5)
                    .map((asset) => (
                      <div key={asset.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`p-1 rounded ${getTypeColor(asset.type)}`}>
                            {getFileIcon(asset.type, asset.contentType)}
                          </div>
                          <span className="text-white text-sm">{asset.name}</span>
                        </div>
                        <Badge variant="secondary">{asset.hits.toLocaleString()}</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}