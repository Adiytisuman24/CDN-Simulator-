"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScenarioBuilder } from '@/components/scenario-builder';
import { MetricsDashboard } from '@/components/metrics-dashboard';
import { AssetManager } from '@/components/asset-manager';
import { NetworkTopology } from '@/components/network-topology';
import { TrafficSimulator } from '@/components/traffic-simulator';
import { Play, Pause, Square, Activity, Globe, Settings, Database } from 'lucide-react';

export default function CDNSimulator() {
  const [simulationState, setSimulationState] = useState<'stopped' | 'running' | 'paused'>('stopped');
  const [activeTab, setActiveTab] = useState('scenario');

  const handleStartSimulation = () => {
    setSimulationState('running');
    setActiveTab('metrics');
  };

  const handlePauseSimulation = () => {
    setSimulationState('paused');
  };

  const handleStopSimulation = () => {
    setSimulationState('stopped');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">CDN Simulator</h1>
                <p className="text-slate-400 text-sm">Visualize & optimize delivery networks</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Badge variant={simulationState === 'running' ? 'default' : simulationState === 'paused' ? 'secondary' : 'outline'}>
                <Activity className={`w-3 h-3 mr-1 ${simulationState === 'running' ? 'animate-pulse' : ''}`} />
                {simulationState.charAt(0).toUpperCase() + simulationState.slice(1)}
              </Badge>
              
              <div className="flex space-x-2">
                <Button 
                  size="sm" 
                  onClick={handleStartSimulation}
                  disabled={simulationState === 'running'}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Play className="w-4 h-4 mr-1" />
                  Start
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={handlePauseSimulation}
                  disabled={simulationState !== 'running'}
                >
                  <Pause className="w-4 h-4 mr-1" />
                  Pause
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={handleStopSimulation}
                  disabled={simulationState === 'stopped'}
                >
                  <Square className="w-4 h-4 mr-1" />
                  Stop
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="scenario" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Scenario</span>
            </TabsTrigger>
            <TabsTrigger value="topology" className="flex items-center space-x-2">
              <Globe className="w-4 h-4" />
              <span>Topology</span>
            </TabsTrigger>
            <TabsTrigger value="assets" className="flex items-center space-x-2">
              <Database className="w-4 h-4" />
              <span>Assets</span>
            </TabsTrigger>
            <TabsTrigger value="metrics" className="flex items-center space-x-2">
              <Activity className="w-4 h-4" />
              <span>Metrics</span>
            </TabsTrigger>
            <TabsTrigger value="traffic" className="flex items-center space-x-2">
              <Play className="w-4 h-4" />
              <span>Traffic</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="scenario" className="space-y-6">
            <ScenarioBuilder />
          </TabsContent>

          <TabsContent value="topology" className="space-y-6">
            <NetworkTopology simulationState={simulationState} />
          </TabsContent>

          <TabsContent value="assets" className="space-y-6">
            <AssetManager />
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <MetricsDashboard simulationState={simulationState} />
          </TabsContent>

          <TabsContent value="traffic" className="space-y-6">
            <TrafficSimulator simulationState={simulationState} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}