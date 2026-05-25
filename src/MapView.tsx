import { useEffect, useMemo } from 'react';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Tooltip,
  Marker,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { teams, getFlag } from './data';
import type { RouteResult } from './solver';

interface Props {
  startLocation: [number, number] | null;
  onSetStart: (loc: [number, number]) => void;
  routeResult: RouteResult | null;
  hoveredTeam: number | null;
  onHoverTeam: (idx: number | null) => void;
}

function ClickHandler({ onClick }: { onClick: (loc: [number, number]) => void }) {
  useMapEvents({
    click(e) {
      onClick([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

function FitBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length > 0) {
      const bounds = L.latLngBounds(points.map(p => L.latLng(p[0], p[1])));
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }
  }, [points, map]);
  return null;
}

function stopColor(index: number, total: number): string {
  const t = index / Math.max(total - 1, 1);
  const r = Math.round(0 + t * 245);
  const g = Math.round(180 - t * 22);
  const b = Math.round(216 - t * 199);
  return `rgb(${r},${g},${b})`;
}

function makeStopIcon(index: number, total: number, isHovered: boolean) {
  const size = isHovered ? 26 : 22;
  const bg = stopColor(index, total);
  return L.divIcon({
    className: '',
    html: `<div class="stop-marker" style="width:${size}px;height:${size}px;background:${bg};${isHovered ? 'transform:scale(1.2);z-index:1000;' : ''}">${index + 1}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

const startIcon = L.divIcon({
  className: '',
  html: `<div class="start-marker-dot" style="width:28px;height:28px;background:#ef4444;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(239,68,68,0.6);">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
  </div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export default function MapView({
  startLocation,
  onSetStart,
  routeResult,
  hoveredTeam,
  onHoverTeam,
}: Props) {
  const routePositions = useMemo(() => {
    if (!routeResult || !startLocation) return [];
    const pts: [number, number][] = [startLocation];
    for (const idx of routeResult.stops) {
      pts.push([teams[idx].lat, teams[idx].lng]);
    }
    pts.push(startLocation);
    return pts;
  }, [routeResult, startLocation]);

  const fitPoints = useMemo(() => {
    if (routePositions.length > 0) return routePositions;
    return teams.map(t => [t.lat, t.lng] as [number, number]);
  }, [routePositions]);

  const stopIndexMap = useMemo(() => {
    const m = new Map<number, number>();
    if (routeResult) {
      routeResult.stops.forEach((teamIdx, stopIdx) => m.set(teamIdx, stopIdx));
    }
    return m;
  }, [routeResult]);

  return (
    <MapContainer
      center={[35, -98]}
      zoom={4}
      style={{ width: '100%', height: '100%' }}
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
      />
      <ClickHandler onClick={onSetStart} />
      <FitBounds points={fitPoints} />

      {routePositions.length > 0 && (
        <Polyline
          positions={routePositions}
          pathOptions={{
            color: '#0ea5e9',
            weight: 2.5,
            opacity: 0.7,
            dashArray: '8 6',
          }}
        />
      )}

      {teams.map((team, i) => {
        const stopIdx = stopIndexMap.get(i);
        const isInRoute = stopIdx !== undefined;
        const isHovered = hoveredTeam === i;

        if (isInRoute) {
          return (
            <Marker
              key={team.code}
              position={[team.lat, team.lng]}
              icon={makeStopIcon(stopIdx, routeResult!.stops.length, isHovered)}
              eventHandlers={{
                mouseover: () => onHoverTeam(i),
                mouseout: () => onHoverTeam(null),
              }}
            >
              <Tooltip direction="top" offset={[0, -14]} className="custom-tooltip">
                <span style={{ fontWeight: 600 }}>
                  #{stopIdx + 1} {getFlag(team.code)} {team.name}
                </span>
                <br />
                <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                  FIFA #{team.fifaRanking} · {team.city}, {team.state}
                </span>
              </Tooltip>
            </Marker>
          );
        }

        return (
          <CircleMarker
            key={team.code}
            center={[team.lat, team.lng]}
            radius={isHovered ? 7 : 5}
            pathOptions={{
              color: '#64748b',
              fillColor: isHovered ? '#0ea5e9' : '#94a3b8',
              fillOpacity: isHovered ? 0.9 : 0.6,
              weight: 1,
            }}
            eventHandlers={{
              mouseover: () => onHoverTeam(i),
              mouseout: () => onHoverTeam(null),
            }}
          >
            <Tooltip direction="top" offset={[0, -8]}>
              <span style={{ fontWeight: 600 }}>
                {getFlag(team.code)} {team.name}
              </span>
              <br />
              <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                FIFA #{team.fifaRanking} · {team.city}, {team.state}
              </span>
            </Tooltip>
          </CircleMarker>
        );
      })}

      {startLocation && (
        <Marker position={startLocation} icon={startIcon}>
          <Tooltip direction="top" offset={[0, -16]} permanent={false}>
            <span style={{ fontWeight: 600 }}>Your Starting Location</span>
          </Tooltip>
        </Marker>
      )}
    </MapContainer>
  );
}
