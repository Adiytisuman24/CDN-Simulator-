"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity, Clock, Zap, Database, TrendingUp, TrendingDown, Server } from 'lucide-react';

interface MetricsDashboardProps {
  simulationState: 'stopped' | 'running' | 'paused';
}

export function MetricsDashboard({ simulationState }: MetricsDashboardProps) {
  const [metrics, setMetrics] = useState({
    totalRequests: 0,
    hitRatio: 0,
    avgLatency: 0,
    throughput: 0,
    originLoad: 0,
    cacheSize: 0
  });

  const [latencyData, setLatencyData] = useState([
    { time: '00:00', p50: 45, p95: 120, p99: 250 },
    { time: '00:01', p50: 42, p95: 115, p99: 245 },
    { time: '00:02', p50: 38, p95: 108, p99: 230 },
    { time: '00:03', p50: 44, p95: 125, p99: 260 },
    { time: '00:04', p50: 41, p95: 118, p99: 240 },
    { time: '00:05', p50: 39, p95: 112, p99: 235 }
  ]);

  const [hitMissData, setHitMissData] = useState([
    { name: 'Cache Hits', value: 75, color: '#10B981' },
    { name: 'Cache Misses', value: 25, color: '#F59E0B' }
  ]);

  const [regionData, setRegionData] = useState([
    { region: 'US East', requests: 1250, avgLatency: 42, hitRatio: 78 },
    { region: 'US West', requests: 980, avgLatency: 38, hitRatio: 82 },
    { region: 'EU West', requests: 750, avgLatency: 55, hitRatio: 74 },
    { region: 'AP Southeast', requests: 420, avgLatency: 67, hitRatio: 71 }
  ]);

  const [throughputData, setThroughputData] = useState([
    { time: '00:00', requests: 450, bytes: 25.2 },
    { time: '00:01', requests: 520, bytes: 28.8 },
    { time: '00:02', requests: 480, bytes: 26.9 },
    { time: '00:03', requests: 610, bytes: 34.1 },
    { time: '00:04', requests: 580, bytes: 32.3 },
    { time: '00:05', requests: 520, bytes: 29.1 }
  ]);

  // Simulate real-time updates when simulation is running
  useEffect(() => {
    if (simulationState === 'running') {
      const interval = setInterval(() => {
        setMetrics(prev => ({
          totalRequests: prev.totalRequests + Math.floor(Math.random() * 50) + 10,
          hitRatio: Math.max(60, Math.min(85, prev.hitRatio + (Math.random() - 0.5) * 2)),
          avgLatency: Math.max(30, Math.min(80, prev.avgLatency + (Math.random() - 0.5) * 5)),
          throughput: Math.max(400, Math.min(700, prev.throughput + (Math.random() - 0.5) * 50)),
          originLoad: Math.max(10, Math.min(60, prev.originLoad + (Math.random() - 0.5) * 5)),
          cacheSize: Math.max(40, Math.min(85, prev.cacheSize + (Math.random() - 0.5) * 2))
        }));

        // Update charts with new data points
        const newTime = new Date().toLocaleTimeString('en-US', { 
          hour12: false, 
          minute: '2-digit', 
          second: '2-digit' 
        });

        setLatencyData(prev => [
          ...prev.slice(-5),
          {
            time: newTime,
            p50: Math.max(30, Math.min(70, prev[prev.length - 1]?.p50 + (Math.random() - 0.5) * 10)),
            p95: Math.max(80, Math.min(150, prev[prev.length - 1]?.p95 + (Math.random() - 0.5) * 15)),
            p99: Math.max(180, Math.min(300, prev[prev.length - 1]?.p99 + (Math.random() - 0.5) * 20))
          }
        ]);

        setThroughputData(prev => [
          ...prev.slice(-5),
          {
            time: newTime,
            requests: Math.floor(Math.random() * 200) + 400,
            bytes: Math.floor((Math.random() * 10) + 20 * 10) / 10
          }
        ]);
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [simulationState]);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Requests</p>
                <p className="text-2xl font-bold text-white">
                  {metrics.totalRequests.toLocaleString()}
                </p>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
            <div className="mt-2 flex items-center space-x-1">
              <TrendingUp className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-500">+12.5%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Hit Ratio</p>
                <p className="text-2xl font-bold text-white">{metrics.hitRatio.toFixed(1)}%</p>
              </div>
              <Database className="w-8 h-8 text-green-500" />
            </div>
            <div className="mt-2">
              <Progress value={metrics.hitRatio} className="h-1" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Avg Latency</p>
                <p className="text-2xl font-bold text-white">{metrics.avgLatency.toFixed(0)}ms</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="mt-2 flex items-center space-x-1">
              <TrendingDown className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-500">-8.2%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Throughput</p>
                <p className="text-2xl font-bold text-white">{metrics.throughput.toFixed(0)}</p>
                <p className="text-xs text-slate-400">req/s</p>
              </div>
              <Zap className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Origin Load</p>
                <p className="text-2xl font-bold text-white">{metrics.originLoad.toFixed(1)}%</p>
              </div>
              <Server className="w-8 h-8 text-red-500" />
            </div>
            <div className="mt-2">
              <Progress value={metrics.originLoad} className="h-1" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Cache Usage</p>
                <p className="text-2xl font-bold text-white">{metrics.cacheSize.toFixed(1)}%</p>
              </div>
              <Database className="w-8 h-8 text-purple-500" />
            </div>
            <div className="mt-2">
              <Progress value={metrics.cacheSize} className="h-1" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latency Chart */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Response Latency Distribution</CardTitle>
            <CardDescription>P50, P95, and P99 latency percentiles over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={latencyData}>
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
                <Line type="monotone" dataKey="p50" stroke="#10B981" strokeWidth={2} name="P50" />
                <Line type="monotone" dataKey="p95" stroke="#F59E0B" strokeWidth={2} name="P95" />
                <Line type="monotone" dataKey="p99" stroke="#EF4444" strokeWidth={2} name="P99" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Throughput Chart */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Throughput Metrics</CardTitle>
            <CardDescription>Requests per second and bandwidth usage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={throughputData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" />
                <YAxis yAxisId="left" stroke="#9CA3AF" />
                <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px' 
                  }}
                  labelStyle={{ color: '#F3F4F6' }}
                />
                <Area yAxisId="left" type="monotone" dataKey="requests" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Cache Hit/Miss Ratio */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Cache Hit/Miss Ratio</CardTitle>
            <CardDescription>Distribution of cache hits vs misses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={hitMissData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {hitMissData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px' 
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Regional Performance */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Regional Performance</CardTitle>
            <CardDescription>Performance metrics by geographic region</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="region" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px' 
                  }}
                  labelStyle={{ color: '#F3F4F6' }}
                />
                <Bar dataKey="requests" fill="#3B82F6" name="Requests" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Regional Details Table */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Edge Node Performance</CardTitle>
          <CardDescription>Detailed performance metrics for each edge node region</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="text-left text-white p-2">Region</th>
                  <th className="text-left text-white p-2">Requests</th>
                  <th className="text-left text-white p-2">Avg Latency</th>
                  <th className="text-left text-white p-2">Hit Ratio</th>
                  <th className="text-left text-white p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {regionData.map((region) => (
                  <tr key={region.region} className="border-b border-slate-700">
                    <td className="p-2 text-white font-medium">{region.region}</td>
                    <td className="p-2 text-slate-300">{region.requests.toLocaleString()}</td>
                    <td className="p-2 text-slate-300">{region.avgLatency}ms</td>
                    <td className="p-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-slate-300">{region.hitRatio}%</span>
                        <Progress value={region.hitRatio} className="w-16 h-2" />
                      </div>
                    </td>
                    <td className="p-2">
                      <Badge 
                        variant={simulationState === 'running' ? 'default' : 'secondary'}
                        className={simulationState === 'running' ? 'bg-green-600' : ''}
                      >
                        {simulationState === 'running' ? 'Active' : 'Idle'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}