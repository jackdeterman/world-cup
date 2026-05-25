import { Team } from './data';

const EARTH_RADIUS_MI = 3959;
const ROAD_FACTOR = 1.3;
const AVG_SPEED_MPH = 55;

export interface RouteResult {
  stops: number[];
  totalDistance: number;
  segmentDistances: number[];
  estimatedHours: number;
  rankDeviation: number;
}

export function haversine(
  lat1: number, lng1: number,
  lat2: number, lng2: number,
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_MI * Math.asin(Math.sqrt(a));
}

export function computeCampDistMatrix(teams: Team[]): number[][] {
  const n = teams.length;
  const m: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const d = haversine(teams[i].lat, teams[i].lng, teams[j].lat, teams[j].lng);
      m[i][j] = d;
      m[j][i] = d;
    }
  }
  return m;
}

function buildFullMatrix(
  campDist: number[][],
  startLat: number,
  startLng: number,
  teams: Team[],
): number[][] {
  const n = teams.length;
  const size = n + 1;
  const m: number[][] = Array.from({ length: size }, () => new Array(size).fill(0));
  for (let i = 0; i < n; i++) {
    const d = haversine(startLat, startLng, teams[i].lat, teams[i].lng);
    m[0][i + 1] = d;
    m[i + 1][0] = d;
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      m[i + 1][j + 1] = campDist[i][j];
    }
  }
  return m;
}

function nearestNeighbor(dist: number[][], start: number): number[] {
  const n = dist.length;
  const visited = new Set([start]);
  const route = [start];
  let current = start;
  while (visited.size < n) {
    let best = -1;
    let bestD = Infinity;
    for (let i = 0; i < n; i++) {
      if (!visited.has(i) && dist[current][i] < bestD) {
        bestD = dist[current][i];
        best = i;
      }
    }
    visited.add(best);
    route.push(best);
    current = best;
  }
  return route;
}

function routeDistance(route: number[], dist: number[][]): number {
  let total = 0;
  for (let i = 0; i < route.length - 1; i++) {
    total += dist[route[i]][route[i + 1]];
  }
  total += dist[route[route.length - 1]][route[0]];
  return total;
}

function twoOpt(route: number[], dist: number[][]): number[] {
  const r = [...route];
  const n = r.length;
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 1; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        const prevI = r[i - 1];
        const curI = r[i];
        const curJ = r[j];
        const nextJ = j + 1 < n ? r[j + 1] : r[0];
        const delta =
          dist[prevI][curJ] + dist[curI][nextJ] -
          dist[prevI][curI] - dist[curJ][nextJ];
        if (delta < -1e-10) {
          let l = i, h = j;
          while (l < h) {
            [r[l], r[h]] = [r[h], r[l]];
            l++; h--;
          }
          improved = true;
        }
      }
    }
  }
  return r;
}

function computeRankDeviation(
  route: number[],
  idealPos: Map<number, number>,
): number {
  let dev = 0;
  for (let i = 1; i < route.length; i++) {
    const ideal = idealPos.get(route[i]) ?? 0;
    dev += Math.abs(ideal - (i - 1));
  }
  return dev;
}

function blendedGreedy(
  dist: number[][],
  start: number,
  rankOrder: number[],
  alpha: number,
): number[] {
  const n = dist.length;
  const totalCamps = n - 1;

  const idealPos = new Map<number, number>();
  rankOrder.forEach((idx, pos) => idealPos.set(idx, pos));

  let maxDist = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (dist[i][j] > maxDist) maxDist = dist[i][j];
    }
  }

  const visited = new Set([start]);
  const route = [start];

  for (let step = 0; step < totalCamps; step++) {
    let bestScore = Infinity;
    let bestNext = -1;
    for (let i = 0; i < n; i++) {
      if (visited.has(i)) continue;
      const distScore = dist[route[route.length - 1]][i] / maxDist;
      const ideal = idealPos.get(i) ?? 0;
      const rankScore = Math.abs(ideal - step) / totalCamps;
      const score = (1 - alpha) * distScore + alpha * rankScore;
      if (score < bestScore) {
        bestScore = score;
        bestNext = i;
      }
    }
    visited.add(bestNext);
    route.push(bestNext);
  }
  return route;
}

function computeBlendedCost(
  route: number[],
  dist: number[][],
  idealPos: Map<number, number>,
  alpha: number,
  maxDist: number,
  totalCamps: number,
): number {
  let distCost = 0;
  for (let i = 0; i < route.length - 1; i++) {
    distCost += dist[route[i]][route[i + 1]];
  }
  distCost += dist[route[route.length - 1]][route[0]];
  distCost /= maxDist * totalCamps;

  let rankCost = 0;
  for (let i = 1; i < route.length; i++) {
    const ideal = idealPos.get(route[i]) ?? 0;
    rankCost += Math.abs(ideal - (i - 1));
  }
  rankCost /= (totalCamps * totalCamps) / 4;

  return (1 - alpha) * distCost + alpha * rankCost;
}

function twoOptBlended(
  route: number[],
  dist: number[][],
  idealPos: Map<number, number>,
  alpha: number,
): number[] {
  const r = [...route];
  const n = r.length;
  const totalCamps = n - 1;
  let maxDist = 0;
  for (let i = 0; i < dist.length; i++) {
    for (let j = 0; j < dist.length; j++) {
      if (dist[i][j] > maxDist) maxDist = dist[i][j];
    }
  }

  let bestCost = computeBlendedCost(r, dist, idealPos, alpha, maxDist, totalCamps);
  let improved = true;

  while (improved) {
    improved = false;
    for (let i = 1; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        const prevI = r[i - 1];
        const curI = r[i];
        const curJ = r[j];
        const nextJ = j + 1 < n ? r[j + 1] : r[0];

        const distDelta =
          dist[prevI][curJ] + dist[curI][nextJ] -
          dist[prevI][curI] - dist[curJ][nextJ];

        let rankDelta = 0;
        for (let k = i; k <= j; k++) {
          const ideal = idealPos.get(r[k]) ?? 0;
          const oldPos = k - 1;
          const newPos = i + j - k - 1;
          rankDelta += Math.abs(ideal - newPos) - Math.abs(ideal - oldPos);
        }

        const normDistDelta = distDelta / (maxDist * totalCamps);
        const normRankDelta = rankDelta / ((totalCamps * totalCamps) / 4);
        const delta = (1 - alpha) * normDistDelta + alpha * normRankDelta;

        if (delta < -1e-10) {
          let l = i, h = j;
          while (l < h) {
            [r[l], r[h]] = [r[h], r[l]];
            l++; h--;
          }
          bestCost += delta;
          improved = true;
        }
      }
    }
  }
  return r;
}

export function computeRoute(
  startLocation: [number, number],
  teams: Team[],
  campDist: number[][],
  alpha: number,
): RouteResult {
  const n = teams.length;
  const fullDist = buildFullMatrix(campDist, startLocation[0], startLocation[1], teams);

  const rankOrder = teams
    .map((t, i) => ({ idx: i + 1, rank: t.fifaRanking }))
    .sort((a, b) => b.rank - a.rank)
    .map(t => t.idx);

  const idealPos = new Map<number, number>();
  rankOrder.forEach((idx, pos) => idealPos.set(idx, pos));

  let route: number[];

  if (alpha < 0.01) {
    route = nearestNeighbor(fullDist, 0);
    route = twoOpt(route, fullDist);
  } else if (alpha > 0.99) {
    route = [0, ...rankOrder];
  } else {
    route = blendedGreedy(fullDist, 0, rankOrder, alpha);
    route = twoOptBlended(route, fullDist, idealPos, alpha);
  }

  let totalDist = 0;
  const segments: number[] = [];
  for (let i = 0; i < route.length - 1; i++) {
    const d = fullDist[route[i]][route[i + 1]];
    segments.push(d);
    totalDist += d;
  }
  const returnDist = fullDist[route[route.length - 1]][route[0]];
  segments.push(returnDist);
  totalDist += returnDist;

  const rankDev = computeRankDeviation(route, idealPos);
  const teamIndices = route.slice(1).map(i => i - 1);

  return {
    stops: teamIndices,
    totalDistance: totalDist * ROAD_FACTOR,
    segmentDistances: segments.map(d => d * ROAD_FACTOR),
    estimatedHours: (totalDist * ROAD_FACTOR) / AVG_SPEED_MPH,
    rankDeviation: rankDev,
  };
}
