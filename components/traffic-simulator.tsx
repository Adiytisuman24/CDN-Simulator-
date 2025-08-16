"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Play, Pause, Users, Zap, Target, Settings, TrendingUp, Activity } from 'lucide-react';

interface TrafficSimulatorProps {
  simulationState: 'stopped' | 'running' | 'paused';
}

interface TrafficPattern {
  id: string;
  name: string;
  description: string;
  rps: number;
  duration: number;
  pattern: 'constant' | 'burst' | 'ramp' | 'spike';
}

interface ClientLocation {
  region: string;
  percentage: number;
  avgLatency: number;
}

export function TrafficSimulator({ simulationState }: TrafficSimulatorProps) {
  const [trafficPatterns] = useState<TrafficPattern[]>([
    {
      id: 'constant',
      name: 'Steady Load',
      description: 'Constant traffic for baseline testing',
      rps: 100,
      duration: 300,
      pattern: 'constant'
    },
    {
      id: 'burst',
      name: 'Traffic Burst',
      description: 'Sudden spike in traffic to test scaling',
      rps: 500,
      duration: 60,
      pattern: 'burst'
    },
    {
      id: 'ramp',
      name: 'Gradual Ramp',
      description: 'Slowly increasing load over time',
      rps: 200,
      duration: 600,
      pattern: 'ramp'
    },
    {
      id: 'flash',
      name: 'Flash Sale',
      description: 'Extreme spike simulating flash sale traffic',
      rps: 1000,
      duration: 30,
      pattern: 'spike'
    }
  ]);

  const [clientLocations] = useState<ClientLocation[]>([
    { region: 'North America', percentage: 45, avgLatency: 42 },
    { region: 'Europe', percentage: 30, avgLatency: 55 },
    { region: 'Asia Pacific', percentage: 20, avgLatency: 67 },
    { region: 'South America', percentage: 5, avgLatency: 89 }
  ]);

  const [selectedPattern, setSelectedPattern] = useState('constant');
  const [customRps, setCustomRps] = useState(100);
  const [customDuration, setCustomDuration] = useState(300);
  const [currentRps, setCurrentRps] = useState(0);
  const [totalRequests, setTotalRequests] = useState(0);
  const [errorRate, setErrorRate] = useState(0);

  const [trafficData, setTrafficData] = useState([
    { time: '00:00', rps: 0, errors: 0, latency: 0 }
  ]);

  const [loadTestResults, setLoadTestResults] = useState({
    p50: 42,
    p95: 125,
    p99: 280,
    errorRate: 0.1,
    throughput: 98.5
  });

  // Simulate real-time traffic data
  useEffect(() => {
    if (simulationState === 'running') {
      const interval = setInterval(() => {
        const pattern = trafficPatterns.find(p => p.id === selectedPattern);
        const baseRps = pattern?.rps || customRps;
        
        let currentRpsValue = baseRps;
        if (pattern?.pattern === 'burst') {
          currentRpsValue = baseRps + Math.sin(Date.now() / 1000) * 200;
        } else if (pattern?.pattern === 'spike') {
          currentRpsValue = baseRps + Math.random() * 500;
        } else if (pattern?.pattern === 'ramp') {
          currentRpsValue = baseRps + (Math.sin(Date.now() / 5000) + 1) * 150;
        }

        const rpsWithNoise = Math.max(0, currentRpsValue + (Math.random() - 0.5) * 50);
        const currentErrors = Math.random() * 5;
        const currentLatency = 30 + Math.random() * 40;

        setCurrentRps(rpsWithNoise);
        setTotalRequests(prev => prev + Math.floor(rpsWithNoise / 2));
        setErrorRate(currentErrors);

        const newTime = new Date().toLocaleTimeString('en-US', { 
          hour12: false, 
          minute: '2-digit', 
          second: '2-digit' 
        });

        setTrafficData(prev => [
          ...prev.slice(-20),
          {
            time: newTime,
            rps: rpsWithNoise,
            errors: currentErrors,
            latency: currentLatency
          }
        ]);

        // Update load test results
        setLoadTestResults(prev => ({
          p50: Math.max(20, Math.min(80, prev.p50 + (Math.random() - 0.5) * 5)),
          p95: Math.max(60, Math.min(200, prev.p95 + (Math.random() - 0.5) * 10)),
          p99: Math.max(150, Math.min(400, prev.p99 + (Math.random() - 0.5) * 20)),
          errorRate: Math.max(0, Math.min(5, currentErrors)),
          throughput: Math.max(70, Math.min(100, prev.throughput + (Math.random() - 0.5) * 5))
        }));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [simulationState, selectedPattern, customRps]);

  const getPatternIcon = (pattern: string) => {
    switch (pattern) {
      case 'constant': return <Activity className="w-4 h-4" />;
      case 'burst': return <Zap className="w-4 h-4" />;
      case 'ramp': return <TrendingUp className="w-4 h-4" />;
      case 'spike': return <Target className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getPatternColor = (pattern: string) => {
    switch (pattern) {
      case 'constant': return 'border-blue-500';
      case 'burst': return 'border-orange-500';
      case 'ramp': return 'border-green-500';
      case 'spike': return 'border-red-500';
      default: return 'border-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Traffic Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Current RPS</p>
                <p className="text-2xl font-bold text-white">{currentRps.toFixed(0)}</p>
              </div>
              <Zap className={`w-8 h-8 ${simulationState === 'running' ? 'text-green-500 animate-pulse' : 'text-gray-500'}`} />
            </div>
            <div className="mt-2 text-xs text-slate-400">
              Target: {trafficPatterns.find(p => p.id === selectedPattern)?.rps || customRps} RPS
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Requests</p>
                <p className="text-2xl font-bold text-white">{totalRequests.toLocaleString()}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Error Rate</p>
                <p className={`text-2xl font-bold ${errorRate > 1 ? 'text-red-400' : 'text-green-400'}`}>
                  {errorRate.toFixed(2)}%
                </p>
              </div>
              <Target className={`w-8 h-8 ${errorRate > 1 ? 'text-red-500' : 'text-green-500'}`} />
            </div>
            <Progress value={errorRate} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Throughput</p>
                <p className="text-2xl font-bold text-white">{loadTestResults.throughput.toFixed(1)}%</p>
              </div>
              <Activity className="w-8 h-8 text-purple-500" />
            </div>
            <Progress value={loadTestResults.throughput} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="patterns" className="space-y-4">
        <TabsList className="bg-slate-700/50 border border-slate-600">
          <TabsTrigger value="patterns">Traffic Patterns</TabsTrigger>
          <TabsTrigger value="clients">Client Distribution</TabsTrigger>
          <TabsTrigger value="analytics">Load Testing</TabsTrigger>
        </TabsList>

        <TabsContent value="patterns" className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Traffic Pattern Configuration</span>
              </CardTitle>
              <CardDescription>
                Choose a predefined traffic pattern or configure custom load testing parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Predefined Patterns */}
              <div>
                <Label className="text-white text-lg">Predefined Patterns</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                  {trafficPatterns.map((pattern) => (
                    <Card
                      key={pattern.id}
                      className={`cursor-pointer transition-all border-2 ${
                        selectedPattern === pattern.id 
                          ? getPatternColor(pattern.pattern) + ' bg-slate-700/50' 
                          : 'border-slate-600 bg-slate-700/30 hover:bg-slate-700/40'
                      }`}
                      onClick={() => setSelectedPattern(pattern.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getPatternIcon(pattern.pattern)}
                            <h3 className="font-semibold text-white">{pattern.name}</h3>
                          </div>
                          <Badge variant="outline">{pattern.rps} RPS</Badge>
                        </div>
                        <p className="text-sm text-slate-400 mb-2">{pattern.description}</p>
                        <div className="text-xs text-slate-500">
                          Duration: {pattern.duration}s
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Custom Configuration */}
              <div>
                <Label className="text-white text-lg">Custom Configuration</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                  <div>
                    <Label className="text-white text-sm">Requests per Second</Label>
                    <Input
                      type="number"
                      value={customRps}
                      onChange={(e) => setCustomRps(parseInt(e.target.value) || 0)}
                      className="mt-1 bg-slate-700 border-slate-600 text-white"
                      min="1"
                      max="2000"
                    />
                  </div>
                  <div>
                    <Label className="text-white text-sm">Duration (seconds)</Label>
                    <Input
                      type="number"
                      value={customDuration}
                      onChange={(e) => setCustomDuration(parseInt(e.target.value) || 0)}
                      className="mt-1 bg-slate-700 border-slate-600 text-white"
                      min="10"
                      max="3600"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Real-time Traffic Chart */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Real-time Traffic Flow</CardTitle>
              <CardDescription>
                Live view of requests per second and error rates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px' 
                    }}
                    labelStyle={{ color: '#F3F4F6' }}
                  />
                  <Area type="monotone" dataKey="rps" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} name="RPS" />
                  <Area type="monotone" dataKey="errors" stackId="2" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} name="Errors/sec" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clients" className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Client Geographic Distribution</CardTitle>
              <CardDescription>
                Configure the geographic distribution of simulated client traffic
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {clientLocations.map((location) => (
                  <div key={location.region} className="bg-slate-700/30 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-white">{location.region}</h3>
                      <Badge variant="outline">{location.percentage}%</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Traffic Share</span>
                        <span className="text-white">{location.percentage}%</span>
                      </div>
                      <Progress value={location.percentage} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Avg Latency</span>
                        <span className="text-white">{location.avgLatency}ms</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Load Test Results</CardTitle>
              <CardDescription>
                Performance metrics and analysis from current traffic simulation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">Response Times</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">P50 (median)</span>
                      <span className="text-white font-medium">{loadTestResults.p50.toFixed(0)}ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">P95</span>
                      <span className="text-white font-medium">{loadTestResults.p95.toFixed(0)}ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">P99</span>
                      <span className="text-white font-medium">{loadTestResults.p99.toFixed(0)}ms</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">Reliability</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Success Rate</span>
                      <span className={`font-medium ${loadTestResults.errorRate < 1 ? 'text-green-400' : 'text-red-400'}`}>
                        {(100 - loadTestResults.errorRate).toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Error Rate</span>
                      <span className={`font-medium ${loadTestResults.errorRate < 1 ? 'text-green-400' : 'text-red-400'}`}>
                        {loadTestResults.errorRate.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Throughput</span>
                      <span className="text-white font-medium">{loadTestResults.throughput.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">Performance Grade</h3>
                  <div className="text-center">
                    <div className={`text-4xl font-bold mb-2 ${
                      loadTestResults.throughput > 90 ? 'text-green-400' :
                      loadTestResults.throughput > 70 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {loadTestResults.throughput > 90 ? 'A' :
                       loadTestResults.throughput > 80 ? 'B' :
                       loadTestResults.throughput > 70 ? 'C' : 'D'}
                    </div>
                    <p className="text-slate-400 text-sm">Overall Performance</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Latency Distribution Chart */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Latency Distribution Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px' 
                    }}
                    labelStyle={{ color: '#F3F4F6' }}
                  />
                  <Line type="monotone" dataKey="latency" stroke="#10B981" strokeWidth={2} name="Latency (ms)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}