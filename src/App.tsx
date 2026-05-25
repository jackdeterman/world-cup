import { useState, useMemo } from 'react';
import { teams } from './data';
import { computeCampDistMatrix, computeRoute } from './solver';
import MapView from './MapView';
import Sidebar from './Sidebar';

export default function App() {
  const [startLocation, setStartLocation] = useState<[number, number] | null>(null);
  const [alpha, setAlpha] = useState(0.5);
  const [hoveredTeam, setHoveredTeam] = useState<number | null>(null);

  const campDist = useMemo(() => computeCampDistMatrix(teams), []);

  const routeResult = useMemo(() => {
    if (!startLocation) return null;
    return computeRoute(startLocation, teams, campDist, alpha);
  }, [startLocation, campDist, alpha]);

  return (
    <div className="grid w-screen overflow-hidden" style={{ gridTemplateColumns: '400px 1fr', gridTemplateRows: '100vh', height: '100vh' }}>
      <Sidebar
        startLocation={startLocation}
        alpha={alpha}
        onAlphaChange={setAlpha}
        routeResult={routeResult}
        onClearStart={() => setStartLocation(null)}
        hoveredTeam={hoveredTeam}
        onHoverTeam={setHoveredTeam}
      />
      <MapView
        startLocation={startLocation}
        onSetStart={setStartLocation}
        routeResult={routeResult}
        hoveredTeam={hoveredTeam}
        onHoverTeam={setHoveredTeam}
      />
    </div>
  );
}
