"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2, Server, Globe, Users, Settings } from 'lucide-react';

interface EdgeNode {
  id: string;
  name: string;
  region: string;
  capacity: number;
  cachePolicy: string;
  weight: number;
}

interface Origin {
  id: string;
  name: string;
  endpoint: string;
  region: string;
}

interface LoadBalancingRule {
  algorithm: string;
  weights: Record<string, number>;
}

export function ScenarioBuilder() {
  const [scenarioName, setScenarioName] = useState('');
  const [edgeNodes, setEdgeNodes] = useState<EdgeNode[]>([]);
  const [origins, setOrigins] = useState<Origin[]>([]);
  const [lbRule, setLbRule] = useState<LoadBalancingRule>({
    algorithm: 'round-robin',
    weights: {}
  });

  const addEdgeNode = () => {
    const newNode: EdgeNode = {
      id: `edge-${Date.now()}`,
      name: `Edge Node ${edgeNodes.length + 1}`,
      region: 'us-east',
      capacity: 1024,
      cachePolicy: 'LRU',
      weight: 1
    };
    setEdgeNodes([...edgeNodes, newNode]);
  };

  const removeEdgeNode = (id: string) => {
    setEdgeNodes(edgeNodes.filter(node => node.id !== id));
  };

  const updateEdgeNode = (id: string, field: keyof EdgeNode, value: any) => {
    setEdgeNodes(edgeNodes.map(node => 
      node.id === id ? { ...node, [field]: value } : node
    ));
  };

  const addOrigin = () => {
    const newOrigin: Origin = {
      id: `origin-${Date.now()}`,
      name: `Origin ${origins.length + 1}`,
      endpoint: 'https://cdn-origin.example.com',
      region: 'us-central'
    };
    setOrigins([...origins, newOrigin]);
  };

  const removeOrigin = (id: string) => {
    setOrigins(origins.filter(origin => origin.id !== id));
  };

  const updateOrigin = (id: string, field: keyof Origin, value: any) => {
    setOrigins(origins.map(origin => 
      origin.id === id ? { ...origin, [field]: value } : origin
    ));
  };

  const regions = [
    { value: 'us-east', label: 'US East (N. Virginia)' },
    { value: 'us-west', label: 'US West (Oregon)' },
    { value: 'us-central', label: 'US Central (Iowa)' },
    { value: 'eu-west', label: 'EU West (Ireland)' },
    { value: 'eu-central', label: 'EU Central (Frankfurt)' },
    { value: 'ap-southeast', label: 'AP Southeast (Singapore)' },
    { value: 'ap-northeast', label: 'AP Northeast (Tokyo)' }
  ];

  const cachePolicies = ['LRU', 'TTL', 'LFU', 'FIFO'];
  const lbAlgorithms = ['round-robin', 'least-connections', 'weighted', 'consistent-hash'];

  return (
    <div className="space-y-6">
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Scenario Configuration</span>
          </CardTitle>
          <CardDescription>
            Define your CDN architecture, edge nodes, origins, and load balancing rules
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="scenario-name" className="text-white">Scenario Name</Label>
            <Input
              id="scenario-name"
              value={scenarioName}
              onChange={(e) => setScenarioName(e.target.value)}
              placeholder="Enter scenario name..."
              className="mt-1 bg-slate-700 border-slate-600 text-white"
            />
          </div>

          <Tabs defaultValue="edges" className="space-y-4">
            <TabsList className="bg-slate-700/50 border border-slate-600">
              <TabsTrigger value="edges" className="flex items-center space-x-2">
                <Server className="w-4 h-4" />
                <span>Edge Nodes</span>
                <Badge variant="secondary">{edgeNodes.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="origins" className="flex items-center space-x-2">
                <Globe className="w-4 h-4" />
                <span>Origins</span>
                <Badge variant="secondary">{origins.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="balancing" className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Load Balancing</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="edges" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">Edge Nodes</h3>
                <Button onClick={addEdgeNode} size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Edge Node
                </Button>
              </div>

              <div className="space-y-4">
                {edgeNodes.map((node) => (
                  <Card key={node.id} className="bg-slate-700/50 border-slate-600">
                    <CardContent className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <Label className="text-white text-sm">Name</Label>
                          <Input
                            value={node.name}
                            onChange={(e) => updateEdgeNode(node.id, 'name', e.target.value)}
                            className="mt-1 bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-white text-sm">Region</Label>
                          <Select 
                            value={node.region} 
                            onValueChange={(value) => updateEdgeNode(node.id, 'region', value)}
                          >
                            <SelectTrigger className="mt-1 bg-slate-600 border-slate-500 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {regions.map(region => (
                                <SelectItem key={region.value} value={region.value}>
                                  {region.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-white text-sm">Capacity (MB)</Label>
                          <Input
                            type="number"
                            value={node.capacity}
                            onChange={(e) => updateEdgeNode(node.id, 'capacity', parseInt(e.target.value))}
                            className="mt-1 bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-white text-sm">Cache Policy</Label>
                          <Select 
                            value={node.cachePolicy} 
                            onValueChange={(value) => updateEdgeNode(node.id, 'cachePolicy', value)}
                          >
                            <SelectTrigger className="mt-1 bg-slate-600 border-slate-500 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {cachePolicies.map(policy => (
                                <SelectItem key={policy} value={policy}>
                                  {policy}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{node.region}</Badge>
                          <Badge variant="outline">{node.cachePolicy}</Badge>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeEdgeNode(node.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {edgeNodes.length === 0 && (
                  <Card className="bg-slate-700/30 border-slate-600 border-dashed">
                    <CardContent className="p-8 text-center">
                      <Server className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-400">No edge nodes configured</p>
                      <p className="text-sm text-slate-500">Add your first edge node to get started</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="origins" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">Origin Servers</h3>
                <Button onClick={addOrigin} size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Origin
                </Button>
              </div>

              <div className="space-y-4">
                {origins.map((origin) => (
                  <Card key={origin.id} className="bg-slate-700/50 border-slate-600">
                    <CardContent className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label className="text-white text-sm">Name</Label>
                          <Input
                            value={origin.name}
                            onChange={(e) => updateOrigin(origin.id, 'name', e.target.value)}
                            className="mt-1 bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-white text-sm">Endpoint</Label>
                          <Input
                            value={origin.endpoint}
                            onChange={(e) => updateOrigin(origin.id, 'endpoint', e.target.value)}
                            className="mt-1 bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-white text-sm">Region</Label>
                          <Select 
                            value={origin.region} 
                            onValueChange={(value) => updateOrigin(origin.id, 'region', value)}
                          >
                            <SelectTrigger className="mt-1 bg-slate-600 border-slate-500 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {regions.map(region => (
                                <SelectItem key={region.value} value={region.value}>
                                  {region.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <Badge variant="outline">{origin.region}</Badge>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeOrigin(origin.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {origins.length === 0 && (
                  <Card className="bg-slate-700/30 border-slate-600 border-dashed">
                    <CardContent className="p-8 text-center">
                      <Globe className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-400">No origin servers configured</p>
                      <p className="text-sm text-slate-500">Add your first origin server to get started</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="balancing" className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Load Balancing Configuration</h3>
              
              <Card className="bg-slate-700/50 border-slate-600">
                <CardContent className="p-4 space-y-4">
                  <div>
                    <Label className="text-white text-sm">Load Balancing Algorithm</Label>
                    <Select 
                      value={lbRule.algorithm} 
                      onValueChange={(value) => setLbRule({ ...lbRule, algorithm: value })}
                    >
                      <SelectTrigger className="mt-1 bg-slate-600 border-slate-500 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {lbAlgorithms.map(algorithm => (
                          <SelectItem key={algorithm} value={algorithm}>
                            {algorithm.split('-').map(word => 
                              word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {lbRule.algorithm === 'weighted' && (
                    <div>
                      <Label className="text-white text-sm">Region Weights</Label>
                      <div className="mt-2 space-y-2">
                        {Array.from(new Set(edgeNodes.map(node => node.region))).map(region => (
                          <div key={region} className="flex items-center space-x-2">
                            <Badge variant="outline">{region}</Badge>
                            <Input
                              type="number"
                              min="1"
                              max="10"
                              value={lbRule.weights[region] || 1}
                              onChange={(e) => setLbRule({
                                ...lbRule,
                                weights: { ...lbRule.weights, [region]: parseInt(e.target.value) || 1 }
                              })}
                              className="w-20 bg-slate-600 border-slate-500 text-white"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Separator className="bg-slate-600" />

          <div className="flex justify-end space-x-3">
            <Button variant="outline" className="border-slate-600 text-white">
              Load Template
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Save Scenario
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}