import fs from "node:fs";
import path from "node:path";
import { geoContains, geoNaturalEarth1, geoBounds } from "d3-geo";
import { feature } from "topojson-client";
import landAtlas from "world-atlas/land-110m.json" with { type: "json" };

const VIEWBOX_WIDTH = 640;
const VIEWBOX_HEIGHT = 400;
const GRID_STEP = 7.5;
const DOT_RADIUS = 1.45;

const projection = geoNaturalEarth1()
  .rotate([-66, 0])
  .scale(225)
  .translate([VIEWBOX_WIDTH / 2 - 12, VIEWBOX_HEIGHT / 2 + 48]);

const KUWAIT_HQ = {
  id: "kuwait",
  label: "KUWAIT (HQ)",
  coordinates: [47.99, 29.38],
};

const NETWORK_NODES = [
  { id: "poland", label: "POLAND", coordinates: [21.01, 52.23], labelDx: -9, labelDy: 3, textAnchor: "end" },
  { id: "dubai", label: "DUBAI", coordinates: [55.27, 25.2], labelDx: -8, labelDy: 16, textAnchor: "end" },
  { id: "india", label: "INDIA", coordinates: [72.87, 19.07], labelDx: 8, labelDy: 15, textAnchor: "start" },
  { id: "thailand", label: "THAILAND", coordinates: [100.5, 13.75], labelDx: 0, labelDy: 16, textAnchor: "middle" },
  { id: "vietnam", label: "VIETNAM", coordinates: [105.85, 21.03], labelDx: 0, labelDy: -29, textAnchor: "middle", leaderLine: true },
  { id: "philippines", label: "PHILIPPINES", coordinates: [120.98, 14.6], labelDx: 9, labelDy: 3, textAnchor: "start", arcLiftRatio: 0.3 },
];

const landGeo = feature(landAtlas, landAtlas.objects.land);
const polygons = [];

for (const feat of landGeo.features) {
  const geom = feat.geometry;
  if (!geom) continue;
  const polygonRings =
    geom.type === "Polygon"
      ? [geom.coordinates]
      : geom.type === "MultiPolygon"
      ? geom.coordinates
      : [];

  for (const coordinates of polygonRings) {
    const polyFeature = { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates } };
    const bounds = geoBounds(polyFeature);
    if (bounds[1][1] < -45 || bounds[0][1] > 70) continue;
    polygons.push({
      feat: polyFeature,
      minLon: bounds[0][0],
      minLat: bounds[0][1],
      maxLon: bounds[1][0],
      maxLat: bounds[1][1],
    });
  }
}

function isInsideLand(lonLat) {
  const [lon, lat] = lonLat;
  for (let i = 0; i < polygons.length; i++) {
    const p = polygons[i];
    if (lat < p.minLat || lat > p.maxLat) continue;
    if (p.minLon <= p.maxLon) {
      if (lon < p.minLon || lon > p.maxLon) continue;
    } else if (lon < p.minLon && lon > p.maxLon) {
      continue;
    }
    if (geoContains(p.feat, lonLat)) return true;
  }
  return false;
}

const parts = [];
const d = DOT_RADIUS * 2;
for (let y = GRID_STEP / 2; y < VIEWBOX_HEIGHT; y += GRID_STEP) {
  for (let x = GRID_STEP / 2; x < VIEWBOX_WIDTH; x += GRID_STEP) {
    const lonLat = projection.invert([x, y]);
    if (!lonLat) continue;
    const [lon, lat] = lonLat;
    if (lon < -22 || lon > 165 || lat < -45 || lat > 70) continue;
    if (isInsideLand(lonLat)) {
      const startX = (x - DOT_RADIUS).toFixed(1);
      const cy = y.toFixed(1);
      parts.push(`M${startX},${cy}a${DOT_RADIUS},${DOT_RADIUS} 0 1,0 ${d},0a${DOT_RADIUS},${DOT_RADIUS} 0 1,0 -${d},0`);
    }
  }
}

const hubPos = projection(KUWAIT_HQ.coordinates).map((v) => Number(v.toFixed(1)));
const [kx, ky] = hubPos;

const projectedNodes = NETWORK_NODES.map((node) => {
  const [nx, ny] = projection(node.coordinates).map((v) => Number(v.toFixed(1)));
  const dist = Math.hypot(nx - kx, ny - ky);
  const lift = Math.max(22, dist * (node.arcLiftRatio ?? 0.28));
  const cx = (kx + nx) / 2;
  const cy = (ky + ny) / 2 - lift;
  return {
    id: node.id,
    label: node.label,
    x: nx,
    y: ny,
    labelDx: node.labelDx,
    labelDy: node.labelDy,
    textAnchor: node.textAnchor,
    leaderLine: Boolean(node.leaderLine),
    arcPath: `M ${kx.toFixed(1)} ${ky.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`,
  };
});

const out = `// Auto-generated from world-atlas/land-110m.json using d3-geo (geoNaturalEarth1 + geoContains)
// Regenerate via: node scripts/generate-world-dots.mjs

export interface ProjectedMapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  labelDx: number;
  labelDy: number;
  textAnchor: "start" | "middle" | "end";
  leaderLine: boolean;
  arcPath: string;
}

export const MAP_VIEWBOX = { width: ${VIEWBOX_WIDTH}, height: ${VIEWBOX_HEIGHT} } as const;
export const KUWAIT_HQ_LABEL = "${KUWAIT_HQ.label}";
export const KUWAIT_HUB_POS: readonly [number, number] = [${kx}, ${ky}];
export const LAND_DOT_PATH = ${JSON.stringify(parts.join(""))};
export const PROJECTED_MAP_NODES: ProjectedMapNode[] = ${JSON.stringify(projectedNodes, null, 2)};
`;

fs.writeFileSync(path.join(process.cwd(), "data/worldMapDots.ts"), out, "utf8");
console.log("Generated data/worldMapDots.ts with", parts.length, "dots.");
