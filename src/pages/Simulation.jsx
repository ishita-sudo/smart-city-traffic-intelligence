import { useEffect, useMemo, useState } from 'react';
import { subscribeToTraffic } from '../services/trafficService';
import { optimizeSignals, simulateInfrastructureChange, generatePlanningInsights } from '../utils/trafficEngine';
import { Hammer, Play } from 'lucide-react';
import NavBar from '../components/NavBar';

const Simulation = () => {
  const [junctions, setJunctions] = useState([]);
  const [laneAdjustment, setLaneAdjustment] = useState(2);
  const [simulated, setSimulated] = useState([]);

  useEffect(() => {
    const unsub = subscribeToTraffic((data) => setJunctions(data));
    return () => unsub();
  }, []);

  const baselineSignals = useMemo(() => optimizeSignals(junctions), [junctions]);
  const planning = useMemo(() => generatePlanningInsights(junctions), [junctions]);

  const runSimulation = () => {
    setSimulated(simulateInfrastructureChange(junctions, laneAdjustment));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <NavBar />

      <header className="mb-8 flex flex-col gap-3">
        <div className="flex items-center gap-3 text-slate-400">
          <Hammer className="text-blue-400" />
          <h1 className="text-2xl font-bold">Infrastructure Simulation</h1>
        </div>
        <p className="text-slate-400 max-w-2xl">
          Explore the impact of signal timing and lane improvements with simulated city-scale scenarios.
        </p>
      </header>

      {junctions.length === 0 && (
        <div className="rounded-3xl border border-amber-500 bg-amber-950/10 p-6 mb-6 text-amber-200">
          <h2 className="text-lg font-semibold text-white">No traffic data available</h2>
          <p className="mt-2 text-slate-400">Please load demo traffic using the Dashboard or point the app to your Firestore traffic dataset.</p>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-sm text-slate-500 uppercase">Signal Strategy</span>
          <p className="mt-4 text-slate-200">{baselineSignals.length ? 'Adaptive AI timing applied to critical corridors.' : 'Waiting for junction data...'}</p>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-sm text-slate-500 uppercase">Policy Preview</span>
          <p className="mt-4 text-slate-200">{planning.recommendation}</p>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-sm text-slate-500 uppercase">Current Hotspots</span>
          <p className="mt-4 text-slate-200">{planning.hotspots.length ? planning.hotspots.join(', ') : 'No major hotspots yet.'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <label className="mb-3 block text-sm font-semibold text-slate-300">Lane expansion scenario</label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="5"
              value={laneAdjustment}
              onChange={(e) => setLaneAdjustment(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-slate-200 font-bold">+{laneAdjustment}</span>
          </div>
          <button
            onClick={runSimulation}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition"
          >
            <Play size={16} /> Run Simulation
          </button>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <span className="text-sm text-slate-500 uppercase">Simulation Impact</span>
          <p className="mt-4 text-slate-200">Adjust lane capacities and compare the predicted traffic effect across intersections.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <h2 className="text-lg font-semibold mb-4">Before / After Volume</h2>
          <div className="space-y-4">
            {(simulated.length ? simulated : junctions).slice(0, 6).map((item) => (
              <div key={item.id} className="rounded-2xl bg-slate-900 p-4">
                <div className="flex justify-between gap-3">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-slate-400 text-sm">{item.trafficVolume}% → {item.simulatedVolume ?? item.trafficVolume}%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-700 overflow-hidden">
                  <div className="h-full bg-cyan-500" style={{ width: `${item.simulatedVolume ?? item.trafficVolume}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
          <h2 className="text-lg font-semibold mb-4">High-Risk Zones</h2>
          <div className="space-y-3">
            {junctions.filter((j) => j.trafficVolume > 85).map((j) => (
              <div key={j.id} className="rounded-2xl bg-slate-900 p-4 flex items-center justify-between gap-3">
                <span>{j.name}</span>
                <span className="text-rose-400 text-sm">Critical</span>
              </div>
            ))}
            {junctions.filter((j) => j.trafficVolume > 85).length === 0 && (
              <p className="text-slate-500 text-sm">No critical risk zones identified.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
