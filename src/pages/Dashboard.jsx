import { useEffect, useMemo, useState } from 'react';
import { db } from '../firebase/config';
import { updateDoc, doc } from 'firebase/firestore';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, AlertTriangle, Navigation, Clock } from 'lucide-react';
import NavBar from '../components/NavBar';
import { generatePlanningInsights } from '../utils/trafficEngine';
import { seedDemoTraffic, subscribeToTraffic } from '../services/trafficService';

const Dashboard = () => {
  const [junctions, setJunctions] = useState([]);
  const [demoLoading, setDemoLoading] = useState(false);
  const [firestoreError, setFirestoreError] = useState(false);

  useEffect(() => {
    const unsub = subscribeToTraffic((data) => {
      setJunctions(data);
      setFirestoreError(false);
    });
    return () => unsub();
  }, []);

  const insights = useMemo(() => generatePlanningInsights(junctions), [junctions]);

  const toggleSignalAuto = async (id, currentMode) => {
    const ref = doc(db, "junctions", id);
    await updateDoc(ref, { autoOptimize: !currentMode });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <NavBar />

      <header className="flex flex-col gap-4 mb-8 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Navigation className="text-blue-400" /> SmartCity Traffic Command
          </h1>
          <p className="text-slate-400">Real-time Urban Mobility Intelligence for city planners.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-slate-700 bg-slate-800 p-4">
            <span className="text-xs text-slate-500 uppercase">Active Alerts</span>
            <div className="mt-2 text-red-400 font-bold flex items-center gap-1">
              <AlertTriangle size={16} /> {junctions.filter(j => j.trafficVolume > 80).length} Hotspots
            </div>
          </div>
          <div className="rounded-3xl border border-slate-700 bg-slate-800 p-4">
            <span className="text-xs text-slate-500 uppercase">City Insights</span>
            <div className="mt-2 text-slate-200">{insights.hotspots.length} monitored zones</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {junctions.length === 0 && (
          <div className="lg:col-span-3 rounded-3xl border border-amber-500 bg-amber-950/10 p-6 text-amber-200">
            <h2 className="text-lg font-semibold text-white">No traffic data detected</h2>
            <p className="mt-2 text-slate-400">Connect your Firestore collection named <code>junctions</code> or load demo traffic data to see analytics and simulation results.</p>
            <button
              onClick={async () => {
                setDemoLoading(true);
                try {
                  await seedDemoTraffic();
                } finally {
                  setDemoLoading(false);
                }
              }}
              className="mt-4 inline-flex items-center rounded-2xl bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
            >
              {demoLoading ? 'Loading demo data...' : 'Load Demo Traffic Data'}
            </button>
            {firestoreError && <p className="mt-3 text-sm text-rose-300">Firestore access failed; demo data will be used locally.</p>}
          </div>
        )}
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-xs text-slate-500 uppercase">Top Hotspots</span>
          <div className="mt-4 space-y-2">
            {insights.hotspots.map((name) => (
              <div key={name} className="rounded-2xl bg-slate-900 p-3 text-sm">{name}</div>
            ))}
            {insights.hotspots.length === 0 && <p className="text-slate-500">No hotspots detected yet.</p>}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-xs text-slate-500 uppercase">Average Load</span>
          <p className="mt-4 text-4xl font-black text-white">{insights.averageVolume}%</p>
          <p className="mt-2 text-slate-400 text-sm">Overall congestion across monitored intersections.</p>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-xs text-slate-500 uppercase">Signal Recommendation</span>
          <p className="mt-4 text-slate-200 text-sm">{insights.recommendation}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Map Visualization */}
        <div className="lg:col-span-2 bg-slate-800 rounded-xl p-4 border border-slate-700 h-[500px]">
          <h2 className="text-lg font-semibold mb-4">City Grid Visualization</h2>
          <div className="grid grid-cols-4 gap-4 h-full pb-10">
            {junctions.map((j) => (
              <div 
                key={j.id} 
                className={`relative rounded-lg p-4 transition-all border-2 ${
                  j.trafficVolume > 80 ? 'border-red-500 bg-red-500/10' : 'border-slate-600 bg-slate-700'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="font-bold text-sm uppercase">{j.name}</span>
                  <div className={`w-3 h-3 rounded-full animate-pulse ${j.trafficVolume > 80 ? 'bg-red-500' : 'bg-green-500'}`} />
                </div>
                <div className="mt-4">
                  <div className="text-2xl font-black">{j.trafficVolume}%</div>
                  <span className="text-xs text-slate-400 block italic">Density Score</span>
                </div>
                <div className="absolute bottom-2 left-2 right-2 h-1 bg-slate-600 rounded">
                  <div className="h-full bg-blue-400 rounded transition-all" style={{width: `${j.trafficVolume}%`}} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Controls & Optimization */}
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="text-blue-400" /> Signal Optimization
            </h2>
            <div className="space-y-4">
              {junctions.map(j => (
                <div key={j.id} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">{j.name}</p>
                    <p className="text-xs text-slate-500">Green: {j.greenTime}s | Mode: {j.autoOptimize ? 'AI' : 'Manual'}</p>
                  </div>
                  <button 
                    onClick={() => toggleSignalAuto(j.id, j.autoOptimize)}
                    className={`px-3 py-1 rounded text-xs font-bold transition ${
                      j.autoOptimize ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {j.autoOptimize ? 'AUTO ON' : 'ENABLE AI'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="text-purple-400" /> City Throughput
            </h2>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={junctions}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Tooltip contentStyle={{backgroundColor: '#1e293b', border: 'none'}} />
                  <Line type="monotone" dataKey="trafficVolume" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;