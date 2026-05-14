export const calculateCongestion = (vehicleCount, laneCapacity) => {
  const ratio = vehicleCount / laneCapacity;
  if (ratio > 0.8) return { level: 'High', color: 'bg-red-500', alert: true };
  if (ratio > 0.5) return { level: 'Medium', color: 'bg-yellow-500', alert: false };
  return { level: 'Low', color: 'bg-green-500', alert: false };
};

// AI Simulation for Signal Optimization
export const optimizeSignals = (junctions) => {
  return junctions.map(j => ({
    ...j,
    recommendedGreenTime: j.trafficVolume > 80 ? 90 : 45, // Dynamic logic
    status: j.trafficVolume > 90 ? "Critical" : "Stable"
  }));
};

export const predictCongestionTrend = (junction) => {
  const volatility = Math.min(Math.max((junction.trafficVolume - 50) / 50, -1), 1);
  const projected = Math.round(Math.min(Math.max(junction.trafficVolume + volatility * 10 + 5, 0), 100));
  return {
    current: junction.trafficVolume,
    projected,
    trend: projected > junction.trafficVolume ? 'Rising' : 'Stable',
  };
};

export const computeAccidentRisk = (junction) => {
  const baseRisk = junction.trafficVolume / 100;
  const congestionFactor = junction.trafficVolume > 75 ? 0.25 : 0;
  const intersectionComplexity = junction.laneCapacity > 4 ? 0.15 : 0.05;
  const score = Math.min(1, baseRisk + congestionFactor + intersectionComplexity);
  let riskLabel = 'Low';
  if (score > 0.75) riskLabel = 'High';
  else if (score > 0.45) riskLabel = 'Medium';
  return { score, riskLabel };
};

export const generatePlanningInsights = (junctions) => {
  const sortedByVolume = [...junctions].sort((a, b) => b.trafficVolume - a.trafficVolume);
  const hotspots = sortedByVolume.slice(0, 3).map(j => j.name);
  const unstableSignals = junctions.filter(j => j.trafficVolume > 85).map(j => j.name);
  const averageVolume = Math.round(junctions.reduce((sum, j) => sum + j.trafficVolume, 0) / Math.max(junctions.length, 1));
  return {
    hotspots,
    unstableSignals,
    averageVolume,
    recommendation: unstableSignals.length > 0 ? 'Prioritize adaptive signal timing on high-volume corridors.' : 'Maintain current flow and monitor emerging hotspots.',
  };
};

export const simulateInfrastructureChange = (junctions, laneAdjustment) => {
  return junctions.map(j => {
    const capacityMultiplier = 1 + laneAdjustment / 10;
    const adjustedVolume = Math.max(0, Math.round(j.trafficVolume - (capacityMultiplier - 1) * 15));
    return {
      ...j,
      simulatedVolume: Math.min(100, adjustedVolume),
      capacityMultiplier,
      impact: adjustedVolume < j.trafficVolume ? 'Improved' : 'No change',
    };
  });
};