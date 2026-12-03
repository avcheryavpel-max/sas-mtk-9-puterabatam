import React from 'react';
import { DiagramSpec } from '../types/quiz';

interface MathDiagramProps {
  spec: DiagramSpec;
}

const TEAL = '#0f766e';
const TEAL_FILL = 'rgba(20, 184, 166, 0.14)';
const AMBER = '#d97706';
const AMBER_FILL = 'rgba(217, 119, 6, 0.16)';
const SLATE_DARK = '#1e293b';
const SLATE_MUTED = '#64748b';
const GRID_LIGHT = '#e2e8f0';

export const MathDiagram: React.FC<MathDiagramProps> = ({ spec }) => {
  const renderSvg = () => {
    switch (spec.type) {
      case 'parabola': {
        const W = 400;
        const H = 250;
        const padL = 48;
        const padR = 28;
        const padT = 22;
        const padB = 40;
        const plotW = W - padL - padR;
        const plotH = H - padT - padB;
        const toX = (x: number) => padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * plotW;
        const toY = (y: number) => padT + plotH - ((y - spec.yMin) / (spec.yMax - spec.yMin)) * plotH;

        const pts: string[] = [];
        const steps = 60;
        for (let k = 0; k <= steps; k++) {
          const x = spec.xMin + (k / steps) * (spec.xMax - spec.xMin);
          const y = spec.a * x * x + spec.b * x + spec.c;
          pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
        }

        const xTicks = [0, 1, 2, 3, 4];
        const yTicks = [0, 5, 10, 15, 20];

        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label={spec.title}>
            {/* Grid */}
            {xTicks.map((t) => (
              <line key={`gx-${t}`} x1={toX(t)} y1={padT} x2={toX(t)} y2={H - padB} stroke={GRID_LIGHT} strokeWidth="1" />
            ))}
            {yTicks.map((y) => (
              <line key={`gy-${y}`} x1={padL} y1={toY(y)} x2={W - padR} y2={toY(y)} stroke={GRID_LIGHT} strokeWidth="1" />
            ))}
            {/* Axes */}
            <line x1={padL} y1={toY(0)} x2={W - padR + 8} y2={toY(0)} stroke={SLATE_DARK} strokeWidth="1.8" />
            <line x1={toX(0)} y1={padT - 6} x2={toX(0)} y2={H - padB} stroke={SLATE_DARK} strokeWidth="1.8" />
            {/* Labels */}
            {xTicks.map((t) => (
              <text key={`tx-${t}`} x={toX(t)} y={H - padB + 16} textAnchor="middle" fontSize="11" fill={SLATE_MUTED}>
                {t}
              </text>
            ))}
            {yTicks.map((y) => (
              <text key={`ty-${y}`} x={padL - 8} y={toY(y) + 4} textAnchor="end" fontSize="11" fill={SLATE_MUTED}>
                {y}
              </text>
            ))}
            <text x={W - padR} y={H - 8} textAnchor="end" fontSize="11" fontWeight="600" fill={SLATE_DARK}>
              {spec.xLabel || 't'}
            </text>
            <text x={padL + 8} y={padT + 8} textAnchor="start" fontSize="11" fontWeight="600" fill={SLATE_DARK}>
              {spec.yLabel || 'h'}
            </text>
            {/* Dashed reference line at h = 15 */}
            <line
              x1={padL}
              y1={toY(15)}
              x2={W - padR}
              y2={toY(15)}
              stroke={AMBER}
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <text x={W - padR - 4} y={toY(15) - 5} textAnchor="end" fontSize="10" fontWeight="600" fill={AMBER}>
              h = 15 m
            </text>
            {/* Parabola curve */}
            <polyline fill="none" stroke={TEAL} strokeWidth="2.8" points={pts.join(' ')} />
            {/* Highlight vertex */}
            <circle cx={toX(2)} cy={toY(20)} r="4.5" fill={TEAL} stroke="#fff" strokeWidth="1.5" />
            <text x={toX(2)} y={toY(20) - 9} textAnchor="middle" fontSize="11" fontWeight="600" fill={TEAL}>
              Puncak (2, 20)
            </text>
          </svg>
        );
      }

      case 'garden_rect': {
        return (
          <svg viewBox="0 0 380 200" className="w-full max-w-[400px] mx-auto h-auto" role="img" aria-label={spec.title}>
            <rect
              x="65"
              y="36"
              width="240"
              height="112"
              rx="3"
              fill={TEAL_FILL}
              stroke={TEAL}
              strokeWidth="2.2"
            />
            {/* Right-angle markers */}
            <polyline points="65,48 77,48 77,36" fill="none" stroke={TEAL} strokeWidth="1.4" />
            <polyline points="293,36 293,48 305,48" fill="none" stroke={TEAL} strokeWidth="1.4" />
            {/* Area text inside */}
            <text x="185" y="97" textAnchor="middle" fontSize="15" fontWeight="700" fill={TEAL}>
              {spec.areaLabel}
            </text>
            {/* Length dimension */}
            <line x1="65" y1="166" x2="305" y2="166" stroke={SLATE_DARK} strokeWidth="1.4" />
            <line x1="65" y1="160" x2="65" y2="172" stroke={SLATE_DARK} strokeWidth="1.4" />
            <line x1="305" y1="160" x2="305" y2="172" stroke={SLATE_DARK} strokeWidth="1.4" />
            <text x="185" y="185" textAnchor="middle" fontSize="13" fontWeight="600" fill={SLATE_DARK}>
              p = {spec.lengthLabel}
            </text>
            {/* Width dimension */}
            <line x1="322" y1="36" x2="322" y2="148" stroke={SLATE_DARK} strokeWidth="1.4" />
            <line x1="316" y1="36" x2="328" y2="36" stroke={SLATE_DARK} strokeWidth="1.4" />
            <line x1="316" y1="148" x2="328" y2="148" stroke={SLATE_DARK} strokeWidth="1.4" />
            <text x="332" y="96" textAnchor="start" fontSize="13" fontWeight="600" fill={SLATE_DARK}>
              {spec.widthLabel}
            </text>
          </svg>
        );
      }

      case 'balok': {
        // Front face: A(70,170), B(240,170), F(240,80), E(70,80)
        // Back offset: dx=62, dy=-38 => D(132,132), C(302,132), G(302,42), H(132,42)
        const A = [70, 172];
        const B = [245, 172];
        const F = [245, 82];
        const E = [70, 82];
        const D = [132, 134];
        const C = [307, 134];
        const G = [307, 44];
        const H = [132, 44];
        return (
          <svg viewBox="0 0 380 215" className="w-full max-w-[400px] mx-auto h-auto" role="img" aria-label={spec.title}>
            {/* Shaded front/top subtle fill */}
            <polygon points={`${A} ${B} ${C} ${G} ${H} ${E}`} fill="rgba(241, 245, 249, 0.7)" />
            {/* Hidden back edges */}
            <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={D[0]} y1={D[1]} x2={C[0]} y2={C[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={D[0]} y1={D[1]} x2={H[0]} y2={H[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Visible edges */}
            <polygon points={`${A} ${B} ${F} ${E}`} fill="none" stroke={SLATE_DARK} strokeWidth="2" />
            <polygon points={`${E} ${F} ${G} ${H}`} fill="rgba(20, 184, 166, 0.08)" stroke={SLATE_DARK} strokeWidth="2" />
            <polygon points={`${B} ${C} ${G} ${F}`} fill="rgba(20, 184, 166, 0.05)" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Optional diagonal ruang AG */}
            {spec.showDiagonalRuang && (
              <>
                <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={SLATE_MUTED} strokeWidth="1.3" strokeDasharray="3 3" />
                <line x1={A[0]} y1={A[1]} x2={G[0]} y2={G[1]} stroke={AMBER} strokeWidth="2.4" strokeDasharray="6 3" />
                <circle cx={A[0]} cy={A[1]} r="3.5" fill={AMBER} />
                <circle cx={G[0]} cy={G[1]} r="3.5" fill={AMBER} />
              </>
            )}
            {/* Dimension labels */}
            <text x={(A[0] + B[0]) / 2} y={A[1] + 20} textAnchor="middle" fontSize="13" fontWeight="600" fill={TEAL}>
              {spec.pLabel}
            </text>
            <text x={(B[0] + C[0]) / 2 + 16} y={(B[1] + C[1]) / 2 + 10} textAnchor="start" fontSize="13" fontWeight="600" fill={TEAL}>
              {spec.lLabel}
            </text>
            <text x={C[0] + 12} y={(C[1] + G[1]) / 2 + 4} textAnchor="start" fontSize="13" fontWeight="600" fill={TEAL}>
              {spec.tLabel}
            </text>
            {/* Vertex labels */}
            {spec.vertexLabels && (
              <g fontSize="12" fontWeight="700" fill={SLATE_DARK}>
                <text x={A[0] - 14} y={A[1] + 4}>A</text>
                <text x={B[0] + 6} y={B[1] + 12}>B</text>
                <text x={C[0] + 8} y={C[1] + 4}>C</text>
                <text x={D[0] - 14} y={D[1] - 2}>D</text>
                <text x={E[0] - 14} y={E[1] + 2}>E</text>
                <text x={F[0] + 5} y={F[1] - 4}>F</text>
                <text x={G[0] + 8} y={G[1] + 2}>G</text>
                <text x={H[0] - 12} y={H[1] - 4}>H</text>
              </g>
            )}
          </svg>
        );
      }

      case 'kubus': {
        const A = [105, 175];
        const B = [235, 175];
        const F = [235, 65];
        const E = [105, 65];
        const D = [150, 140];
        const C = [280, 140];
        const G = [280, 30];
        const H = [150, 30];
        return (
          <svg viewBox="0 0 380 215" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label={spec.title}>
            <polygon points={`${A} ${B} ${C} ${G} ${H} ${E}`} fill="rgba(241, 245, 249, 0.75)" />
            <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={D[0]} y1={D[1]} x2={C[0]} y2={C[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={D[0]} y1={D[1]} x2={H[0]} y2={H[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <polygon points={`${A} ${B} ${F} ${E}`} fill="none" stroke={SLATE_DARK} strokeWidth="2" />
            <polygon points={`${E} ${F} ${G} ${H}`} fill={TEAL_FILL} stroke={SLATE_DARK} strokeWidth="2" />
            <polygon points={`${B} ${C} ${G} ${F}`} fill="rgba(20, 184, 166, 0.06)" stroke={SLATE_DARK} strokeWidth="2" />
            {spec.showDiagonalRuang && (
              <>
                <line x1={A[0]} y1={A[1]} x2={G[0]} y2={G[1]} stroke={AMBER} strokeWidth="2.4" strokeDasharray="6 3" />
                <circle cx={A[0]} cy={A[1]} r="3.5" fill={AMBER} />
                <circle cx={G[0]} cy={G[1]} r="3.5" fill={AMBER} />
                <text x="195" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill={AMBER}>
                  d ruang
                </text>
              </>
            )}
            <text x={(A[0] + B[0]) / 2} y={A[1] + 20} textAnchor="middle" fontSize="13" fontWeight="600" fill={TEAL}>
              {spec.sLabel}
            </text>
          </svg>
        );
      }

      case 'jaring_balok_options': {
        // Unit u = 14px so 4x2x1 balok fits cleanly in 4 quadrants
        const u = 13;
        const drawRect = (ox: number, oy: number, gx: number, gy: number, gw: number, gh: number, fill = '#f8fafc') => (
          <rect
            key={`${ox}-${oy}-${gx}-${gy}-${gw}-${gh}`}
            x={ox + gx * u}
            y={oy + gy * u}
            width={gw * u}
            height={gh * u}
            fill={fill}
            stroke={SLATE_DARK}
            strokeWidth="1.5"
          />
        );
        return (
          <svg viewBox="0 0 420 265" className="w-full max-w-[460px] mx-auto h-auto" role="img" aria-label={spec.title}>
            {/* Panel (I): Valid 1-4-1 */}
            <g>
              <rect x="6" y="6" width="198" height="122" rx="6" fill="#ffffff" stroke={GRID_LIGHT} />
              <text x="18" y="24" fontSize="12" fontWeight="700" fill={TEAL}>(I)</text>
              {/* ox=60, oy=16; strip: 4x2, 4x1, 4x2, 4x1 + left 1x2 + right 1x2 */}
              {drawRect(60, 18, 1, 0, 4, 2, TEAL_FILL)}
              {drawRect(60, 18, 1, 2, 4, 1, '#f1f5f9')}
              {drawRect(60, 18, 1, 3, 4, 2, TEAL_FILL)}
              {drawRect(60, 18, 1, 5, 4, 1, '#f1f5f9')}
              {drawRect(60, 18, 0, 3, 1, 2, AMBER_FILL)}
              {drawRect(60, 18, 5, 3, 1, 2, AMBER_FILL)}
            </g>
            {/* Panel (II): Valid staggered */}
            <g>
              <rect x="216" y="6" width="198" height="122" rx="6" fill="#ffffff" stroke={GRID_LIGHT} />
              <text x="228" y="24" fontSize="12" fontWeight="700" fill={TEAL}>(II)</text>
              {/* ox=270, oy=18; 4x1, 4x2, 4x1, 4x2 + left 1x2 at y=1..3 + right 1x2 at y=4..6 */}
              {drawRect(270, 18, 1, 0, 4, 1, '#f1f5f9')}
              {drawRect(270, 18, 1, 1, 4, 2, TEAL_FILL)}
              {drawRect(270, 18, 1, 3, 4, 1, '#f1f5f9')}
              {drawRect(270, 18, 1, 4, 4, 2, TEAL_FILL)}
              {drawRect(270, 18, 0, 1, 1, 2, AMBER_FILL)}
              {drawRect(270, 18, 5, 4, 1, 2, AMBER_FILL)}
            </g>
            {/* Panel (III): Invalid (both 1x2 flaps on left) */}
            <g>
              <rect x="6" y="136" width="198" height="122" rx="6" fill="#ffffff" stroke={GRID_LIGHT} />
              <text x="18" y="154" fontSize="12" fontWeight="700" fill={TEAL}>(III)</text>
              {drawRect(60, 148, 1, 0, 4, 2, TEAL_FILL)}
              {drawRect(60, 148, 1, 2, 4, 1, '#f1f5f9')}
              {drawRect(60, 148, 1, 3, 4, 2, TEAL_FILL)}
              {drawRect(60, 148, 1, 5, 4, 1, '#f1f5f9')}
              {drawRect(60, 148, 0, 0, 1, 2, AMBER_FILL)}
              {drawRect(60, 148, 0, 3, 1, 2, AMBER_FILL)}
            </g>
            {/* Panel (IV): Invalid (two 4x1 adjacent in center between two 4x2) */}
            <g>
              <rect x="216" y="136" width="198" height="122" rx="6" fill="#ffffff" stroke={GRID_LIGHT} />
              <text x="228" y="154" fontSize="12" fontWeight="700" fill={TEAL}>(IV)</text>
              {drawRect(270, 148, 1, 0, 4, 2, TEAL_FILL)}
              {drawRect(270, 148, 1, 2, 4, 1, '#f1f5f9')}
              {drawRect(270, 148, 1, 3, 4, 1, '#f1f5f9')}
              {drawRect(270, 148, 1, 4, 4, 2, TEAL_FILL)}
              {drawRect(270, 148, 0, 4, 1, 2, AMBER_FILL)}
              {drawRect(270, 148, 5, 4, 1, 2, AMBER_FILL)}
            </g>
          </svg>
        );
      }

      case 'jaring_kubus_numbered': {
        const s = 54;
        const ox = 82;
        const oy = 20;
        const faces = [
          { num: 1, col: 0, row: 0 },
          { num: 2, col: 1, row: 0 },
          { num: 3, col: 1, row: 1 },
          { num: 4, col: 2, row: 1 },
          { num: 5, col: 3, row: 1 },
          { num: 6, col: 3, row: 2 },
        ];
        return (
          <svg viewBox="0 0 380 205" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label={spec.title}>
            {faces.map((f) => {
              const x = ox + f.col * s;
              const y = oy + f.row * s;
              const isShaded = f.num === spec.shadedFace;
              return (
                <g key={f.num}>
                  <rect
                    x={x}
                    y={y}
                    width={s}
                    height={s}
                    fill={isShaded ? TEAL_FILL : '#ffffff'}
                    stroke={isShaded ? TEAL : SLATE_DARK}
                    strokeWidth={isShaded ? '2.2' : '1.8'}
                  />
                  <text
                    x={x + s / 2}
                    y={y + s / 2 + 6}
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="700"
                    fill={isShaded ? TEAL : SLATE_DARK}
                  >
                    {f.num}
                  </text>
                  {isShaded && (
                    <text
                      x={x + s / 2}
                      y={y + s - 6}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fill={TEAL}
                    >
                      ALAS
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        );
      }

      case 'limas': {
        // Regular square pyramid T.ABCD
        const A = [90, 180];
        const B = [245, 180];
        const C = [295, 138];
        const D = [140, 138];
        const O = [192, 159];
        const T = [192, 34];
        const M = [270, 159]; // midpoint of BC for slant height
        return (
          <svg viewBox="0 0 380 220" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label={spec.title}>
            <polygon points={`${A} ${B} ${C} ${D}`} fill={TEAL_FILL} />
            {/* Hidden base edges & apex edge */}
            <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={D[0]} y1={D[1]} x2={C[0]} y2={C[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={T[0]} y1={T[1]} x2={D[0]} y2={D[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Height TO & apothem OM */}
            <line x1={T[0]} y1={T[1]} x2={O[0]} y2={O[1]} stroke={TEAL} strokeWidth="1.7" strokeDasharray="4 3" />
            <line x1={O[0]} y1={O[1]} x2={M[0]} y2={M[1]} stroke={SLATE_MUTED} strokeWidth="1.3" strokeDasharray="3 3" />
            <line x1={T[0]} y1={T[1]} x2={M[0]} y2={M[1]} stroke={AMBER} strokeWidth="2" />
            {/* Right-angle marker at O */}
            <polyline points={`${O[0]},${O[1] - 10} ${O[0] + 10},${O[1] - 10} ${O[0] + 10},${O[1]}`} fill="none" stroke={TEAL} strokeWidth="1.3" />
            {/* Visible base & lateral edges */}
            <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={SLATE_DARK} strokeWidth="2" />
            <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={SLATE_DARK} strokeWidth="2" />
            <line x1={T[0]} y1={T[1]} x2={A[0]} y2={A[1]} stroke={SLATE_DARK} strokeWidth="2" />
            <line x1={T[0]} y1={T[1]} x2={B[0]} y2={B[1]} stroke={SLATE_DARK} strokeWidth="2" />
            <line x1={T[0]} y1={T[1]} x2={C[0]} y2={C[1]} stroke={SLATE_DARK} strokeWidth="2" />
            {/* Vertices */}
            <g fontSize="12" fontWeight="700" fill={SLATE_DARK}>
              <text x={T[0] - 4} y={T[1] - 8}>T</text>
              <text x={A[0] - 14} y={A[1] + 4}>A</text>
              <text x={B[0] + 5} y={B[1] + 10}>B</text>
              <text x={C[0] + 8} y={C[1] + 2}>C</text>
              <text x={D[0] - 14} y={D[1] - 4}>D</text>
            </g>
            {/* Labels */}
            <text x="168" y="205" textAnchor="middle" fontSize="12" fontWeight="600" fill={TEAL}>
              {spec.baseSideLabel}
            </text>
            <text x="250" y="96" textAnchor="start" fontSize="12" fontWeight="600" fill={AMBER}>
              {spec.heightLabel}
            </text>
          </svg>
        );
      }

      case 'prisma_segitiga': {
        // Right triangular prism lying upright
        const A = [100, 178];
        const B = [220, 178];
        const C = [148, 138];
        const D = [100, 56];
        const E = [220, 56];
        const F = [148, 16];
        return (
          <svg viewBox="0 0 360 210" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label={spec.title}>
            <polygon points={`${D} ${E} ${F}`} fill={TEAL_FILL} stroke={SLATE_DARK} strokeWidth="2" />
            <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={C[0]} y1={C[1]} x2={B[0]} y2={B[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={C[0]} y1={C[1]} x2={F[0]} y2={F[1]} stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Right-angle marker at F on top triangle */}
            <polyline points="140,21 146,27 154,21" fill="none" stroke={TEAL} strokeWidth="1.5" />
            {/* Visible edges */}
            <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={SLATE_DARK} strokeWidth="2" />
            <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={SLATE_DARK} strokeWidth="2" />
            <line x1={B[0]} y1={B[1]} x2={E[0]} y2={E[1]} stroke={SLATE_DARK} strokeWidth="2" />
            {/* Labels */}
            <text x="115" y="34" textAnchor="end" fontSize="12" fontWeight="600" fill={TEAL}>{spec.aLabel}</text>
            <text x="192" y="34" textAnchor="start" fontSize="12" fontWeight="600" fill={TEAL}>{spec.bLabel}</text>
            <text x="235" y="120" textAnchor="start" fontSize="13" fontWeight="600" fill={SLATE_DARK}>
              t = {spec.heightLabel}
            </text>
          </svg>
        );
      }

      case 'tabung': {
        return (
          <svg viewBox="0 0 360 215" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label={spec.title}>
            {/* Body fill */}
            <path d="M 105 55 L 105 162 A 75 22 0 0 0 255 162 L 255 55 Z" fill={TEAL_FILL} />
            {/* Back arc of bottom ellipse */}
            <path d="M 105 162 A 75 22 0 0 1 255 162" fill="none" stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Front arc of bottom ellipse */}
            <path d="M 105 162 A 75 22 0 0 0 255 162" fill="none" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Side lines */}
            <line x1="105" y1="55" x2="105" y2="162" stroke={SLATE_DARK} strokeWidth="2" />
            <line x1="255" y1="55" x2="255" y2="162" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Top ellipse */}
            <ellipse cx="180" cy="55" rx="75" ry="22" fill="#e6fffa" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Diameter line on top */}
            <line x1="105" y1="55" x2="255" y2="55" stroke={AMBER} strokeWidth="2" />
            <circle cx="180" cy="55" r="3" fill={AMBER} />
            <text x="180" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill={AMBER}>
              {spec.radiusLabel}
            </text>
            {/* Height label */}
            <line x1="274" y1="55" x2="274" y2="162" stroke={SLATE_DARK} strokeWidth="1.4" />
            <line x1="268" y1="55" x2="280" y2="55" stroke={SLATE_DARK} strokeWidth="1.4" />
            <line x1="268" y1="162" x2="280" y2="162" stroke={SLATE_DARK} strokeWidth="1.4" />
            <text x="286" y="114" textAnchor="start" fontSize="13" fontWeight="600" fill={TEAL}>
              t = {spec.heightLabel}
            </text>
          </svg>
        );
      }

      case 'kerucut': {
        return (
          <svg viewBox="0 0 360 220" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label={spec.title}>
            {/* Cone body */}
            <path d="M 180 28 L 98 168 A 82 22 0 0 0 262 168 Z" fill={TEAL_FILL} />
            {/* Back base ellipse arc */}
            <path d="M 98 168 A 82 22 0 0 1 262 168" fill="none" stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Front base ellipse arc */}
            <path d="M 98 168 A 82 22 0 0 0 262 168" fill="none" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Height and radius */}
            <line x1="180" y1="28" x2="180" y2="168" stroke={TEAL} strokeWidth="1.7" strokeDasharray="5 4" />
            <line x1="180" y1="168" x2="262" y2="168" stroke={TEAL} strokeWidth="1.8" />
            <polyline points="180,156 192,156 192,168" fill="none" stroke={TEAL} strokeWidth="1.4" />
            {/* Slant sides */}
            <line x1="180" y1="28" x2="98" y2="168" stroke={SLATE_DARK} strokeWidth="2" />
            <line x1="180" y1="28" x2="262" y2="168" stroke={AMBER} strokeWidth="2.4" />
            <circle cx="180" cy="168" r="3" fill={TEAL} />
            {/* Labels */}
            <text x="234" y="96" textAnchor="start" fontSize="13" fontWeight="700" fill={AMBER}>
              {spec.slantLabel || 's'}
            </text>
            <text x="170" y="110" textAnchor="end" fontSize="12" fontWeight="600" fill={TEAL}>
              {spec.heightLabel}
            </text>
            <text x="220" y="185" textAnchor="middle" fontSize="12" fontWeight="600" fill={TEAL}>
              {spec.radiusLabel}
            </text>
          </svg>
        );
      }

      case 'bola': {
        return (
          <svg viewBox="0 0 340 215" className="w-full max-w-[340px] mx-auto h-auto" role="img" aria-label={spec.title}>
            <defs>
              <radialGradient id="sphereGrad" cx="38%" cy="34%" r="65%">
                <stop offset="0%" stopColor="#ccfbf1" />
                <stop offset="65%" stopColor="#99f6e4" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0f766e" stopOpacity="0.25" />
              </radialGradient>
            </defs>
            <circle cx="170" cy="108" r="76" fill="url(#sphereGrad)" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Equator back dashed, front solid */}
            <path d="M 94 108 A 76 22 0 0 1 246 108" fill="none" stroke={SLATE_MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
            <path d="M 94 108 A 76 22 0 0 0 246 108" fill="none" stroke={SLATE_DARK} strokeWidth="1.6" />
            {/* Diameter line */}
            <line x1="94" y1="108" x2="246" y2="108" stroke={AMBER} strokeWidth="2.2" />
            <circle cx="170" cy="108" r="3.5" fill={AMBER} />
            <text x="170" y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill={AMBER}>
              {spec.radiusLabel}
            </text>
          </svg>
        );
      }

      case 'gabungan_tabung_kerucut': {
        // Cylinder on bottom, cone on top sharing circular seam
        return (
          <svg viewBox="0 0 360 255" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label={spec.title}>
            {/* Cylinder body */}
            <path d="M 110 122 L 110 212 A 70 20 0 0 0 250 212 L 250 122 Z" fill={TEAL_FILL} />
            {/* Cone top */}
            <path d="M 180 22 L 110 122 A 70 20 0 0 0 250 122 Z" fill="rgba(217, 119, 6, 0.12)" />
            {/* Bottom ellipse */}
            <path d="M 110 212 A 70 20 0 0 1 250 212" fill="none" stroke={SLATE_MUTED} strokeWidth="1.4" strokeDasharray="5 4" />
            <path d="M 110 212 A 70 20 0 0 0 250 212" fill="none" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Seam ellipse */}
            <path d="M 110 122 A 70 20 0 0 1 250 122" fill="none" stroke={SLATE_MUTED} strokeWidth="1.4" strokeDasharray="5 4" />
            <path d="M 110 122 A 70 20 0 0 0 250 122" fill="none" stroke={SLATE_DARK} strokeWidth="1.8" />
            {/* Outer edges */}
            <line x1="110" y1="122" x2="110" y2="212" stroke={SLATE_DARK} strokeWidth="2" />
            <line x1="250" y1="122" x2="250" y2="212" stroke={SLATE_DARK} strokeWidth="2" />
            <line x1="180" y1="22" x2="110" y2="122" stroke={SLATE_DARK} strokeWidth="2" />
            <line x1="180" y1="22" x2="250" y2="122" stroke={SLATE_DARK} strokeWidth="2" />
            {/* Heights & radius */}
            <line x1="180" y1="22" x2="180" y2="122" stroke={AMBER} strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="180" y1="122" x2="250" y2="122" stroke={TEAL} strokeWidth="1.8" />
            <circle cx="180" cy="122" r="3" fill={TEAL} />
            {/* Labels */}
            <text x="174" y="76" textAnchor="end" fontSize="12" fontWeight="600" fill={AMBER}>
              t = {spec.coneHeightLabel}
            </text>
            <text x="215" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>
              {spec.radiusLabel}
            </text>
            <line x1="270" y1="122" x2="270" y2="212" stroke={SLATE_DARK} strokeWidth="1.3" />
            <line x1="264" y1="122" x2="276" y2="122" stroke={SLATE_DARK} strokeWidth="1.3" />
            <line x1="264" y1="212" x2="276" y2="212" stroke={SLATE_DARK} strokeWidth="1.3" />
            <text x="282" y="171" textAnchor="start" fontSize="12" fontWeight="600" fill={TEAL}>
              t = {spec.cylHeightLabel}
            </text>
          </svg>
        );
      }

      case 'kartesius_translasi':
      case 'kartesius_refleksi': {
        const W = 400;
        const H = 280;
        const padL = 36;
        const padR = 26;
        const padT = 24;
        const padB = 30;
        const plotW = W - padL - padR;
        const plotH = H - padT - padB;
        const xSpan = spec.xMax - spec.xMin;
        const ySpan = spec.yMax - spec.yMin;
        const toX = (x: number) => padL + ((x - spec.xMin) / xSpan) * plotW;
        const toY = (y: number) => padT + plotH - ((y - spec.yMin) / ySpan) * plotH;

        const xTicks: number[] = [];
        for (let x = Math.ceil(spec.xMin); x <= Math.floor(spec.xMax); x++) xTicks.push(x);
        const yTicks: number[] = [];
        for (let y = Math.ceil(spec.yMin); y <= Math.floor(spec.yMax); y++) yTicks.push(y);

        const axisXPos = Math.min(Math.max(0, spec.yMin), spec.yMax);
        const axisYPos = Math.min(Math.max(0, spec.xMin), spec.xMax);

        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label={spec.title}>
            <defs>
              <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#475569" />
              </marker>
            </defs>
            {/* Gridlines */}
            {xTicks.map((x) => (
              <line key={`kx-${x}`} x1={toX(x)} y1={padT} x2={toX(x)} y2={H - padB} stroke={GRID_LIGHT} strokeWidth="1" />
            ))}
            {yTicks.map((y) => (
              <line key={`ky-${y}`} x1={padL} y1={toY(y)} x2={W - padR} y2={toY(y)} stroke={GRID_LIGHT} strokeWidth="1" />
            ))}
            {/* Axes */}
            <line
              x1={padL - 6}
              y1={toY(axisXPos)}
              x2={W - padR + 8}
              y2={toY(axisXPos)}
              stroke={spec.type === 'kartesius_refleksi' && spec.axis === 'x' ? '#dc2626' : SLATE_DARK}
              strokeWidth={spec.type === 'kartesius_refleksi' && spec.axis === 'x' ? '2.4' : '1.7'}
            />
            <line
              x1={toX(axisYPos)}
              y1={padT - 8}
              x2={toX(axisYPos)}
              y2={H - padB + 6}
              stroke={spec.type === 'kartesius_refleksi' && spec.axis === 'y' ? '#dc2626' : SLATE_DARK}
              strokeWidth={spec.type === 'kartesius_refleksi' && spec.axis === 'y' ? '2.4' : '1.7'}
            />
            <text x={W - padR + 12} y={toY(axisXPos) + 4} fontSize="11" fontWeight="700" fill={SLATE_DARK}>X</text>
            <text x={toX(axisYPos) + 6} y={padT - 8} fontSize="11" fontWeight="700" fill={SLATE_DARK}>Y</text>

            {/* Tick numbers */}
            {xTicks.filter((x) => x !== 0).map((x) => (
              <text key={`tx-${x}`} x={toX(x)} y={toY(axisXPos) + 13} textAnchor="middle" fontSize="9.5" fill={SLATE_MUTED}>
                {x}
              </text>
            ))}
            {yTicks.filter((y) => y !== 0).map((y) => (
              <text key={`ty-${y}`} x={toX(axisYPos) - 6} y={toY(y) + 3.5} textAnchor="end" fontSize="9.5" fill={SLATE_MUTED}>
                {y}
              </text>
            ))}

            {/* Original polygon */}
            {spec.polygon && (
              <polygon
                points={spec.polygon.map((p) => `${toX(p.x)},${toY(p.y)}`).join(' ')}
                fill={TEAL_FILL}
                stroke={TEAL}
                strokeWidth="2.2"
              />
            )}
            {/* Image polygon */}
            {spec.polygonImage && (
              <polygon
                points={spec.polygonImage.map((p) => `${toX(p.x)},${toY(p.y)}`).join(' ')}
                fill={AMBER_FILL}
                stroke={AMBER}
                strokeWidth="2.2"
                strokeDasharray="5 3"
              />
            )}
            {/* Arrows for translation */}
            {spec.type === 'kartesius_translasi' &&
              spec.arrows?.map((arr, idx) => (
                <line
                  key={`arr-${idx}`}
                  x1={toX(arr.from.x)}
                  y1={toY(arr.from.y)}
                  x2={toX(arr.to.x)}
                  y2={toY(arr.to.y)}
                  stroke="#475569"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                  markerEnd="url(#arrowHead)"
                />
              ))}
            {/* Points */}
            {spec.points.map((pt, idx) => {
              const col = pt.color || TEAL;
              const isLeftSide = pt.x < 0;
              return (
                <g key={`pt-${idx}`}>
                  <circle cx={toX(pt.x)} cy={toY(pt.y)} r="4" fill={col} stroke="#fff" strokeWidth="1.2" />
                  <text
                    x={toX(pt.x) + (isLeftSide ? -6 : 6)}
                    y={toY(pt.y) + (pt.y >= spec.yMax - 1 ? 13 : -7)}
                    textAnchor={isLeftSide ? 'end' : 'start'}
                    fontSize="10.5"
                    fontWeight="700"
                    fill={col}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        );
      }
    }
  };

  return (
    <figure className="my-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <div className="text-xs font-semibold text-slate-600 mb-2 text-center">{spec.title}</div>
      <div className="w-full overflow-hidden flex justify-center">{renderSvg()}</div>
      {'caption' in spec && spec.caption && (
        <figcaption className="mt-2 text-xs text-slate-500 text-center">{spec.caption}</figcaption>
      )}
    </figure>
  );
};
