"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Globe, Server, Users, Zap, Activity, MapPin, Clock } from 'lucide-react';

interface NetworkTopologyProps {
  simulationState: 'stopped' | 'running' | 'paused';
}

interface EdgeNode {
  id: string;
  name: string;
  region: string;
  location: { lat: number; lng: number };
  status: 'online' | 'offline' | 'degraded';
  load: number;
  connections: number;
  latency: number;
  cacheHitRatio: number;
}

interface Region {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  nodes: EdgeNode[];
  totalLoad: number;
  avgLatency: number;
}

export function NetworkTopology({ simulationState }: NetworkTopologyProps) {
  const [regions, setRegions] = useState<Region[]>([
    {
      id: 'us-east',
      name: 'US East (N. Virginia)',
      location: { lat: 38.9072, lng: -77.0369 },
      totalLoad: 65,
      avgLatency: 42,
      nodes: [
        {
          id: 'edge-use1-01',
          name: 'Edge USE1-01',
          region: 'us-east',
          location: { lat: 38.9072, lng: -77.0369 },
          status: 'online',
          load: 68,
          connections: 1250,
          latency: 38,
          cacheHitRatio: 78
        },
        {
          id: 'edge-use1-02',
          name: 'Edge USE1-02',
          region: 'us-east',
          location: { lat: 39.0458, lng: -76.6413 },
          status: 'online',
          load: 62,
          connections: 890,
          latency: 45,
          cacheHitRatio: 82
        }
      ]
    },
    {
      id: 'us-west',
      name: 'US West (Oregon)',
      location: { lat: 45.5152, lng: -122.6784 },
      totalLoad: 52,
      avgLatency: 35,
      nodes: [
        {
          id: 'edge-usw2-01',
          name: 'Edge USW2-01',
          region: 'us-west',
          location: { lat: 45.5152, lng: -122.6784 },
          status: 'online',
          load: 52,
          connections: 720,
          latency: 35,
          cacheHitRatio: 85
        }
      ]
    },
    {
      id: 'eu-west',
      name: 'EU West (Ireland)',
      location: { lat: 53.3498, lng: -6.2603 },
      totalLoad: 43,
      avgLatency: 48,
      nodes: [
        {
          id: 'edge-euw1-01',
          name: 'Edge EUW1-01',
          region: 'eu-west',
          location: { lat: 53.3498, lng: -6.2603 },
          status: 'degraded',
          load: 43,
          connections: 456,
          latency: 48,
          cacheHitRatio: 74
        }
      ]
    },
    {
      id: 'ap-southeast',
      name: 'AP Southeast (Singapore)',
      location: { lat: 1.3521, lng: 103.8198 },
      totalLoad: 38,
      avgLatency: 62,
      nodes: [
        {
          id: 'edge-aps1-01',
          name: 'Edge APS1-01',
          region: 'ap-southeast',
          location: { lat: 1.3521, lng: 103.8198 },
          status: 'online',
          load: 38,
          connections: 324,
          latency: 62,
          cacheHitRatio: 71
        }
      ]
    }
  ]);

  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  // Simulate real-time updates
  useEffect(() => {
    if (simulationState === 'running') {
      const interval = setInterval(() => {
        setRegions(prevRegions =>
          prevRegions.map(region => ({
            ...region,
            totalLoad: Math.max(20, Math.min(90, region.totalLoad + (Math.random() - 0.5) * 10)),
            avgLatency: Math.max(25, Math.min(80, region.avgLatency + (Math.random() - 0.5) * 5)),
            nodes: region.nodes.map(node => ({
              ...node,
              load: Math.max(15, Math.min(95, node.load + (Math.random() - 0.5) * 8)),
              connections: Math.max(100, node.connections + Math.floor((Math.random() - 0.5) * 50)),
              latency: Math.max(20, Math.min(100, node.latency + (Math.random() - 0.5) * 5)),
              cacheHitRatio: Math.max(60, Math.min(90, node.cacheHitRatio + (Math.random() - 0.5) * 2))
            }))
          }))
        );
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [simulationState]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'degraded': return 'bg-yellow-500';
      case 'offline': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getLoadColor = (load: number) => {
    if (load < 40) return 'text-green-400';
    if (load < 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const totalNodes = regions.reduce((sum, region) => sum + region.nodes.length, 0);
  const avgGlobalLoad = regions.reduce((sum, region) => sum + region.totalLoad, 0) / regions.length;
  const onlineNodes = regions.reduce((sum, region) => 
    sum + region.nodes.filter(node => node.status === 'online').length, 0
  );

  return (
    <div className="space-y-6">
      {/* Global Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Regions</p>
                <p className="text-2xl font-bold text-white">{regions.length}</p>
              </div>
              <Globe className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Active Nodes</p>
                <p className="text-2xl font-bold text-white">{onlineNodes}/{totalNodes}</p>
              </div>
              <Server className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Global Load</p>
                <p className={`text-2xl font-bold ${getLoadColor(avgGlobalLoad)}`}>
                  {avgGlobalLoad.toFixed(1)}%
                </p>
              </div>
              <Activity className="w-8 h-8 text-purple-500" />
            </div>
            <Progress value={avgGlobalLoad} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Network Status</p>
                <p className="text-2xl font-bold text-white">
                  {simulationState === 'running' ? 'Active' : 'Idle'}
                </p>
              </div>
              <Zap className={`w-8 h-8 ${simulationState === 'running' ? 'text-green-500 animate-pulse' : 'text-gray-500'}`} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Network Map Visualization */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span>Global Network Topology</span>
          </CardTitle>
          <CardDescription>
            Interactive visualization of your CDN edge nodes and their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Simplified World Map Representation */}
          <div className="bg-slate-900 rounded-lg p-8 relative overflow-hidden" style={{ height: '400px' }}>
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-10">
              <div className="grid grid-cols-12 h-full">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="border-r border-slate-600"></div>
                ))}
              </div>
            </div>

            {/* Region Nodes */}
            {regions.map((region, index) => (
              <div
                key={region.id}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
                  selectedRegion === region.id ? 'scale-110' : 'hover:scale-105'
                }`}
                style={{
                  left: `${25 + (index * 15)}%`,
                  top: `${40 + Math.sin(index) * 15}%`
                }}
                onClick={() => setSelectedRegion(selectedRegion === region.id ? null : region.id)}
              >
                {/* Node Pulse Effect */}
                <div className={`absolute w-16 h-16 rounded-full animate-ping opacity-20 ${
                  simulationState === 'running' ? 'bg-blue-500' : 'bg-gray-500'
                }`}></div>
                
                {/* Main Node */}
                <div className={`relative w-12 h-12 rounded-full border-4 flex items-center justify-center transition-colors ${
                  simulationState === 'running' 
                    ? 'border-blue-500 bg-blue-600/20' 
                    : 'border-gray-500 bg-gray-600/20'
                }`}>
                  <Server className={`w-6 h-6 ${
                    simulationState === 'running' ? 'text-blue-400' : 'text-gray-400'
                  }`} />
                </div>

                {/* Region Info */}
                <div className="absolute top-14 left-1/2 transform -translate-x-1/2 bg-slate-800/90 backdrop-blur-sm rounded-lg p-2 min-w-max border border-slate-600">
                  <p className="text-white text-sm font-medium">{region.name}</p>
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <span>Load: {region.totalLoad.toFixed(1)}%</span>
                    <span>•</span>
                    <span>Nodes: {region.nodes.length}</span>
                  </div>
                </div>

                {/* Connection Lines */}
                {simulationState === 'running' && index > 0 && (
                  <svg className="absolute top-6 right-12 w-24 h-2 overflow-visible">
                    <line
                      x1="0"
                      y1="1"
                      x2="96"
                      y2="1"
                      stroke="#3B82F6"
                      strokeWidth="1"
                      strokeDasharray="4,4"
                      className="animate-pulse"
                    />
                  </svg>
                )}
              </div>
            ))}

            {/* Traffic Flow Animation */}
            {simulationState === 'running' && (
              <div className="absolute top-1/2 left-1/4 w-1/2 h-px">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping opacity-75"></div>
                <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse ml-8 -mt-1"></div>
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce ml-16 -mt-1"></div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Regional Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {regions.map((region) => (
          <Card key={region.id} className={`bg-slate-800/50 border-slate-700 transition-all ${
            selectedRegion === region.id ? 'ring-2 ring-blue-500' : ''
          }`}>
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>{region.name}</span>
                </span>
                <Badge
                  variant="outline"
                  className={`${getLoadColor(region.totalLoad)} border-current`}
                >
                  {region.totalLoad.toFixed(1)}% load
                </Badge>
              </CardTitle>
              <CardDescription>
                {region.nodes.length} edge node{region.nodes.length !== 1 ? 's' : ''} • 
                Avg latency: {region.avgLatency.toFixed(0)}ms
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {region.nodes.map((node) => (
                <div key={node.id} className="bg-slate-700/30 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(node.status)}`}></div>
                      <span className="text-white font-medium">{node.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-300 text-sm">{node.connections}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">CPU Load</span>
                        <span className={getLoadColor(node.load)}>{node.load.toFixed(1)}%</span>
                      </div>
                      <Progress value={node.load} className="h-2 mt-1" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">Cache Hit Rate</span>
                        <span className="text-green-400">{node.cacheHitRatio.toFixed(1)}%</span>
                      </div>
                      <Progress value={node.cacheHitRatio} className="h-2 mt-1" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-300">Latency: {node.latency.toFixed(0)}ms</span>
                    </div>
                    <Badge
                      variant={node.status === 'online' ? 'default' : node.status === 'degraded' ? 'secondary' : 'destructive'}
                    >
                      {node.status.charAt(0).toUpperCase() + node.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Control Panel */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Network Control Panel</CardTitle>
          <CardDescription>
            Manage your CDN network topology and edge node configurations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="border-slate-600 text-white">
              Add Region
            </Button>
            <Button variant="outline" className="border-slate-600 text-white">
              Deploy Edge Node
            </Button>
            <Button variant="outline" className="border-slate-600 text-white">
              Configure Load Balancer
            </Button>
            <Button variant="outline" className="border-slate-600 text-white">
              Health Check
            </Button>
            <Button variant="outline" className="border-slate-600 text-white">
              Export Topology
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}