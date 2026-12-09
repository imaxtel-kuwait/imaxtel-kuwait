"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { geoContains, geoNaturalEarth1, geoBounds } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, GeoJsonProperties, Polygon } from "geojson";
import landAtlas from "world-atlas/land-110m.json";

interface MarkerConfig {
  id: string;
  label: string;
  coordinates: [number, number]; // [lng, lat]
  labelDx: number;
  labelDy: number;
  textAnchor: "start" | "middle" | "end";
  arcLiftRatio?: number;
  leaderLine?: boolean;
}

const VIEWBOX_WIDTH = 640;
const VIEWBOX_HEIGHT = 400;
const GRID_STEP = 7.5;
const DOT_RADIUS = 1.45;

// Real geographic projection cropped to Europe, Middle East, and Asia (lat -45 to 70)
const projection = geoNaturalEarth1()
  .rotate([-66, 0])
  .scale(225)
  .translate([VIEWBOX_WIDTH / 2 - 12, VIEWBOX_HEIGHT / 2 + 48]);

const KUWAIT_HQ = {
  id: "kuwait",
  label: "KUWAIT (HQ)",
  coordinates: [47.99, 29.38] as [number, number],
};

const NETWORK_NODES: MarkerConfig[] = [
  {
    id: "poland",
    label: "POLAND",
    coordinates: [21.01, 52.23],
    labelDx: -9,
    labelDy: 3,
    textAnchor: "end",
  },
  {
    id: "dubai",
    label: "DUBAI",
    coordinates: [55.27, 25.2],
    labelDx: -8,
    labelDy: 16,
    textAnchor: "end",
  },
  {
    id: "india",
    label: "INDIA",
    coordinates: [72.87, 19.07],
    labelDx: 8,
    labelDy: 15,
    textAnchor: "start",
  },
  {
    id: "thailand",
    label: "THAILAND",
    coordinates: [100.5, 13.75],
    labelDx: 0,
    labelDy: 16,
    textAnchor: "middle",
  },
  {
    id: "vietnam",
    label: "VIETNAM",
    coordinates: [105.85, 21.03],
    labelDx: 0,
    labelDy: -29,
    textAnchor: "middle",
    leaderLine: true,
  },
  {
    id: "philippines",
    label: "PHILIPPINES",
    coordinates: [120.98, 14.6],
    labelDx: 9,
    labelDy: 3,
    textAnchor: "start",
    arcLiftRatio: 0.3,
  },
];

interface LandPolygonEntry {
  feat: Feature<Polygon, GeoJsonProperties>;
  minLon: number;
  minLat: number;
  maxLon: number;
  maxLat: number;
}

function buildLandDotPath(): string {
  const topology = landAtlas as unknown as Topology<{
    land: GeometryCollection;
  }>;
  const landGeo = feature(topology, topology.objects.land);
  const features = landGeo.features;

  const polygons: LandPolygonEntry[] = [];
  for (const feat of features) {
    const geom = feat.geometry;
    if (!geom) continue;
    const polygonRings =
      geom.type === "Polygon"
        ? [geom.coordinates]
        : geom.type === "MultiPolygon"
        ? geom.coordinates
        : [];

    for (const coordinates of polygonRings) {
      const polyFeature: Feature<Polygon, GeoJsonProperties> = {
        type: "Feature",
        properties: {},
        geometry: { type: "Polygon", coordinates },
      };
      const bounds = geoBounds(polyFeature);
      const minLon = bounds[0][0];
      const minLat = bounds[0][1];
      const maxLon = bounds[1][0];
      const maxLat = bounds[1][1];

      // Skip polygons completely outside the cropped Europe/Middle East/Asia latitude band
      if (maxLat < -45 || minLat > 70) continue;
      polygons.push({ feat: polyFeature, minLon, minLat, maxLon, maxLat });
    }
  }

  const isInsideLand = (lonLat: [number, number]): boolean => {
    const [lon, lat] = lonLat;
    for (let i = 0; i < polygons.length; i++) {
      const p = polygons[i];
      if (lat < p.minLat || lat > p.maxLat) continue;
      if (p.minLon <= p.maxLon) {
        if (lon < p.minLon || lon > p.maxLon) continue;
      } else {
        if (lon < p.minLon && lon > p.maxLon) continue;
      }
      if (geoContains(p.feat, lonLat)) return true;
    }
    return false;
  };

  const parts: string[] = [];
  const d = DOT_RADIUS * 2;

  for (let y = GRID_STEP / 2; y < VIEWBOX_HEIGHT; y += GRID_STEP) {
    for (let x = GRID_STEP / 2; x < VIEWBOX_WIDTH; x += GRID_STEP) {
      const lonLat = projection.invert?.([x, y]);
      if (!lonLat) continue;
      const [lon, lat] = lonLat;
      if (lon < -22 || lon > 165 || lat < -45 || lat > 70) continue;

      if (isInsideLand(lonLat)) {
        const startX = (x - DOT_RADIUS).toFixed(1);
        const cy = y.toFixed(1);
        parts.push(
          `M${startX},${cy}a${DOT_RADIUS},${DOT_RADIUS} 0 1,0 ${d},0a${DOT_RADIUS},${DOT_RADIUS} 0 1,0 -${d},0`
        );
      }
    }
  }

  return parts.join("");
}

export const GlobalSourcingMap: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const landDotPath = useMemo(() => buildLandDotPath(), []);

  const hubPos = useMemo(() => {
    return projection(KUWAIT_HQ.coordinates) ?? [248.9, 131.4];
  }, []);

  const projectedNodes = useMemo(() => {
    const [kx, ky] = hubPos;
    return NETWORK_NODES.map((node) => {
      const [nx, ny] = projection(node.coordinates) ?? [0, 0];
      const dist = Math.hypot(nx - kx, ny - ky);
      const lift = Math.max(22, dist * (node.arcLiftRatio ?? 0.28));
      const cx = (kx + nx) / 2;
      const cy = (ky + ny) / 2 - lift;
      const arcPath = `M ${kx.toFixed(1)} ${ky.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;
      return {
        ...node,
        x: nx,
        y: ny,
        arcPath,
      };
    });
  }, [hubPos]);

  const [kx, ky] = hubPos;

  return (
    <div className="w-full h-full min-h-[300px] sm:min-h-[360px] lg:min-h-[400px] bg-[#0B132B] border border-primary relative flex flex-col justify-between p-3.5 xs:p-5 sm:p-8 overflow-hidden rounded-xl sm:rounded-2xl select-none font-poppins">
      {/* Top Header Console Bar */}
      <div className="relative z-20 flex flex-col xs:flex-row xs:items-center justify-between gap-2.5 w-full pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.15em] sm:tracking-[0.2em] text-white uppercase font-poppins">
            Active SCM Network Nodes
          </span>
        </div>
      </div>

      {/* Dotted Geographic World Map SVG */}
      <div className="relative w-full h-full flex items-center justify-center my-2 max-w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          role="img"
          aria-label="Global sourcing network map centered on Kuwait HQ connecting Poland, Dubai, India, Thailand, Vietnam, and the Philippines"
          className="w-full h-auto max-h-[300px] xs:max-h-[340px] sm:max-h-[380px] lg:max-h-[420px] relative z-10 max-w-full"
        >
          {/* Real Geography Land Dot Grid (Single SVG Path) */}
          <path d={landDotPath} fill="#94A3B8" fillOpacity={0.28} />

          {/* Curved Quadratic Bezier Connections from Kuwait HQ */}
          {projectedNodes.map((node, index) => (
            <motion.path
              key={`arc-${node.id}`}
              d={node.arcPath}
              fill="none"
              stroke="#009EE2"
              strokeWidth={1}
              strokeOpacity={0.4}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              initial={{ strokeDashoffset: prefersReducedMotion ? 0 : 1 }}
              whileInView={{ strokeDashoffset: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 1.5,
                      ease: [0.16, 1, 0.3, 1],
                      delay: index * 0.1,
                    }
              }
            />
          ))}

          {/* Partner & Regional Node Markers + Labels */}
          {projectedNodes.map((node) => (
            <g key={`node-${node.id}`}>
              {node.leaderLine && (
                <line
                  x1={node.x}
                  y1={node.y - 4.5}
                  x2={node.x}
                  y2={node.y + node.labelDy + 4}
                  stroke="#94A3B8"
                  strokeOpacity={0.45}
                  strokeWidth={0.75}
                />
              )}

              <circle cx={node.x} cy={node.y} r={3.2} fill="#009EE2" />

              <text
                x={node.x + node.labelDx}
                y={node.y + node.labelDy}
                textAnchor={node.textAnchor}
                fill="#E2E8F0"
                className="text-[8.5px] sm:text-[9.5px] font-poppins font-medium uppercase tracking-[0.14em]"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Kuwait (HQ) Hub Marker + Single Subtle Pulse Ring */}
          <g>
            {!prefersReducedMotion && (
              <motion.circle
                cx={kx}
                cy={ky}
                r={6}
                fill="none"
                stroke="#0C805B"
                strokeWidth={1.25}
                initial={{ r: 5.5, opacity: 0.65 }}
                animate={{ r: 15, opacity: 0 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}

            <circle cx={kx} cy={ky} r={5} fill="#0C805B" />

            {/* Kuwait (HQ) Label Box */}
            <g transform={`translate(${kx - 12}, ${ky})`}>
              <rect
                x={-84}
                y={-9}
                width={84}
                height={18}
                rx={3}
                fill="#0C805B"
              />
              <text
                x={-42}
                y={3}
                textAnchor="middle"
                fill="#FFFFFF"
                className="text-[8.5px] sm:text-[9.5px] font-poppins font-semibold uppercase tracking-[0.12em]"
              >
                {KUWAIT_HQ.label}
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Bottom Caption Bar */}
      <div className="relative z-20 flex flex-col items-start border-t border-white/10 pt-3 w-full max-w-full overflow-hidden font-poppins">
        <span className="text-[10px] font-poppins text-primary uppercase tracking-[0.2em] font-semibold">
          Global Sourcing Infrastructure
        </span>
        <span className="text-[9px] font-mono text-white/50 mt-1 uppercase tracking-wider leading-relaxed whitespace-normal break-words max-w-full">
          Active Hubs &amp; Countries: Kuwait (HQ) / Dubai (UAE Operations) / Poland / Philippines / India / Thailand / Vietnam
        </span>
      </div>
    </div>
  );
};
