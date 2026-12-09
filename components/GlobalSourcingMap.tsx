"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  KUWAIT_HQ_LABEL,
  KUWAIT_HUB_POS,
  LAND_DOT_PATH,
  MAP_VIEWBOX,
  PROJECTED_MAP_NODES,
} from "@/data/worldMapDots";

export const GlobalSourcingMap: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [kx, ky] = KUWAIT_HUB_POS;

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
          viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
          role="img"
          aria-label="Global sourcing network map centered on Kuwait HQ connecting Poland, Dubai, India, Thailand, Vietnam, and the Philippines"
          className="w-full h-auto max-h-[300px] xs:max-h-[340px] sm:max-h-[380px] lg:max-h-[420px] relative z-10 max-w-full"
        >
          {/* Real Geography Land Dot Grid (Single SVG Path) */}
          <path d={LAND_DOT_PATH} fill="#94A3B8" fillOpacity={0.28} />

          {/* Curved Quadratic Bezier Connections from Kuwait HQ */}
          {PROJECTED_MAP_NODES.map((node, index) => (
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
          {PROJECTED_MAP_NODES.map((node) => (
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
                {KUWAIT_HQ_LABEL}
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
