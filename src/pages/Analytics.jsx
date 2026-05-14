import { useEffect, useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { subscribeToTraffic } from '../services/trafficService';
import { computeAccidentRisk, generatePlanningInsights, predictCongestionTrend } from '../utils/trafficEngine';
import { AlertTriangle, Activity, Layers } from 'lucide-react';
import NavBar from '../components/NavBar';

const Analytics = () => {
  const [junctions, setJunctions] = useState([]);

  useEffect(() => {
    const unsub = subscribeToTraffic((data) => setJunctions(data));
    return () => unsub();
  }, []);

  const insights = useMemo(() => generatePlanningInsights(junctions), [junctions]);

  const forecastData = useMemo(
    () => junctions.map((j) => ({
      name: j.name,
      current: j.trafficVolume,
      forecast: predictCongestionTrend(j).projected,
    })),
    [junctions]
  );

  const riskData = useMemo(
    () => junctions.map((j) => ({
      name: j.name,
      risk: Math.round(computeAccidentRisk(j).score * 100),
    })),
    [junctions]
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <NavBar />

      <header className="mb-8 flex flex-col gap-3">
        <div className="flex items-center gap-3 text-slate-400">
          <Layers className="text-blue-400" />
          <h1 className="text-2xl font-bold">City Traffic Analytics</h1>
        </div>
        <p className="text-slate-400 max-w-2xl">
          A centralized analytics dashboard for predictive congestion, risk profiling, and planning intelligence.
        </p>
      </header>

      {junctions.length === 0 && (
        <div className="rounded-3xl border border-amber-500 bg-amber-950/10 p-6 mb-6 text-amber-200">
          <h2 className="text-lg font-semibold text-white">Traffic data is not available yet</h2>
          <p className="mt-2 text-slate-400">Use the Dashboard to load demo traffic data or connect your Firestore <code>junctions</code> collection.</p>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-sm text-slate-500 uppercase">Average City Load</span>
          <p className="mt-4 text-4xl font-black text-white">{insights.averageVolume || 0}%</p>
          <p className="mt-2 text-slate-400">Projected traffic intensity across monitored intersections.</p>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-sm text-slate-500 uppercase">Current Hotspots</span>
          <div className="mt-4 space-y-2">
            {insights.hotspots.length > 0 ? (
              insights.hotspots.map((name) => (
                <div key={name} className="rounded-2xl bg-slate-900 p-3 text-sm text-white">{name}</div>
              ))
            ) : (
              <p className="text-slate-500 text-sm">No hotspots detected yet.</p>
            )}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-sm text-slate-500 uppercase">Recommendations</span>
          <p className="mt-4 text-slate-200 text-sm">{insights.recommendation}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <div className="mb-4 flex items-center gap-2 text-slate-400">
            <Activity className="text-blue-400" />
            <h2 className="text-lg font-semibold">Congestion Forecast</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="4 4" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
                <Line type="monotone" dataKey="current" stroke="#38bdf8" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="forecast" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <div className="mb-4 flex items-center gap-2 text-slate-400">
            <AlertTriangle className="text-orange-400" />
            <h2 className="text-lg font-semibold">Accident Risk Profile</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="4 4" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
                <Bar dataKey="risk" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
