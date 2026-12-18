"use client";

import * as React from "react";
import { motion, type MotionValue } from "motion/react";

interface SunProps {
  x: MotionValue<number> | number;
  y: MotionValue<number> | number;
  opacity: MotionValue<number> | number;
  reducedMotion: boolean;
}

const RAY_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);

/** Gold sun disc with thin concentric ring and 12 slowly rotating short rays. */
export function ScrollSun({ x, y, opacity, reducedMotion }: SunProps) {
  return (
    <motion.g
      id="rooftop-sun"
      style={{ x, y, opacity }}
      aria-hidden="true"
    >
      {/* Faint arc trajectory guide */}
      <circle
        cx={0}
        cy={0}
        r={32}
        fill="var(--gold)"
        fillOpacity={0.2}
        stroke="var(--gold)"
        strokeWidth={1.5}
      />
      <circle cx={0} cy={0} r={22} fill="var(--gold)" fillOpacity={0.92} />
      <circle
        cx={0}
        cy={0}
        r={45}
        fill="none"
        stroke="var(--gold)"
        strokeWidth={1.25}
        strokeOpacity={0.75}
      />
      <motion.g
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={
          reducedMotion
            ? undefined
            : { repeat: Infinity, duration: 54, ease: "linear" }
        }
      >
        {RAY_ANGLES.map((deg) => (
          <line
            key={deg}
            x1={0}
            y1={-53}
            x2={0}
            y2={-62}
            stroke="var(--gold)"
            strokeWidth={1.5}
            strokeLinecap="round"
            transform={`rotate(${deg})`}
          />
        ))}
      </motion.g>
    </motion.g>
  );
}

/** Back horizon layer (0.15x parallax): distant uneven rooftops + Lahore minaret/dome silhouette. */
export function BackSkylineLayer({ y }: { y: MotionValue<number> | number }) {
  return (
    <motion.g
      id="rooftop-layer-back"
      style={{ y }}
      stroke="var(--skyline-stroke)"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.42}
    >
      {/* Distant continuous horizon structures extending past bottom edge */}
      <path
        d="M-20 590 V318 L48 315 L50 296 L118 294 L120 326 L210 323 L212 284 L295 282 L298 312 L360 310 L362 292 L386 292 V222 L392 214 L398 222 V284 L412 284 C418 256, 452 256, 458 284 L474 284 V210 L480 202 L486 210 V296 L565 294 L568 274 L652 272 L655 316 L758 314 L760 286 L852 284 L854 310 L965 307 L968 278 L1065 276 L1068 312 L1175 309 L1178 288 L1280 286 L1283 314 L1385 311 L1388 286 L1460 285 V590 Z"
        fill="var(--paper)"
      />
      {/* Subtle minaret finial & dome ribs */}
      <line x1="392" y1="214" x2="392" y2="205" />
      <line x1="480" y1="202" x2="480" y2="192" />
      <path d="M435 262 V253" />
      {/* Distant roof water tanks */}
      <rect x="230" y="268" width="24" height="14" fill="var(--paper)" />
      <rect x="782" y="269" width="26" height="15" fill="var(--paper)" />
      <rect x="1308" y="271" width="22" height="15" fill="var(--paper)" />
      {/* Distant slim utility pole */}
      <path d="M1115 296 V246 M1103 254 H1127" />
    </motion.g>
  );
}

/** Midground layer (0.30x parallax): flat roofs, tanks on stands, dishes, poles, sagging wires. */
export function MidSkylineLayer({
  y,
  midPanelSheen,
}: {
  y: MotionValue<number> | number;
  midPanelSheen: MotionValue<number> | number;
}) {
  return (
    <motion.g
      id="rooftop-layer-mid"
      style={{ y }}
      stroke="var(--skyline-stroke)"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.76}
    >
      {/* Left-mid terrace cluster */}
      <path
        d="M-20 590 V356 L78 354 L80 332 L176 330 L178 364 L322 361 L325 322 L438 320 L440 366 L520 364 V590 Z"
        fill="var(--paper)"
      />
      {/* Parapet edge hand-drawn line */}
      <path d="M80 341 Q128 340 176 341" fill="none" opacity={0.5} />
      <path d="M325 331 Q382 330 438 331" fill="none" opacity={0.5} />

      {/* Cylindrical water tank on metal stand */}
      <path d="M214 362 V346 M246 362 V346 M218 352 H242" fill="none" />
      <path
        d="M212 320 C212 316, 248 316, 248 320 V345 C248 347, 212 347, 212 345 Z"
        fill="var(--paper)"
      />
      <ellipse cx="230" cy="320" rx="18" ry="3.2" fill="var(--solar)" fillOpacity={0.12} />

      {/* Center-right mid cluster */}
      <path
        d="M500 590 V358 L612 355 L615 328 L742 326 L745 362 L878 359 L880 318 L1045 316 L1048 354 L1215 352 L1218 326 L1342 324 L1345 356 L1460 354 V590 Z"
        fill="var(--paper)"
      />
      <path d="M615 337 Q678 336 742 337" fill="none" opacity={0.5} />
      <path d="M880 327 Q962 326 1045 327" fill="none" opacity={0.5} />

      {/* Concrete tank on center-right roof */}
      <rect x="896" y="294" width="38" height="22" fill="var(--paper)" />
      <line x1="894" y1="294" x2="936" y2="294" />

      {/* Midground tilted solar array (956..1034) */}
      <g>
        <line x1="964" y1="316" x2="964" y2="306" />
        <line x1="1018" y1="316" x2="1018" y2="296" />
        <polygon
          points="952,307 1026,287 1040,296 966,316"
          fill="var(--solar)"
          fillOpacity={0.15}
        />
        <motion.polygon
          points="952,307 1026,287 1040,296 966,316"
          fill="var(--gold)"
          stroke="none"
          style={{ opacity: midPanelSheen }}
        />
        <line x1="977" y1="300" x2="991" y2="309" />
        <line x1="1002" y1="293" x2="1016" y2="302" />
      </g>

      {/* Satellite dish antennas */}
      <g transform="translate(558, 355)">
        <line x1="0" y1="0" x2="0" y2="-13" />
        <path d="M-11 -22 Q0 -8 13 -18" fill="var(--paper)" />
        <line x1="-11" y1="-22" x2="13" y2="-18" opacity={0.65} />
        <line x1="1" y1="-15" x2="7" y2="-25" />
      </g>
      <g transform="translate(1268, 324)">
        <line x1="0" y1="0" x2="0" y2="-12" />
        <path d="M-12 -18 Q-2 -7 10 -22" fill="var(--paper)" />
        <line x1="-12" y1="-18" x2="10" y2="-22" opacity={0.65} />
        <line x1="-1" y1="-14" x2="-7" y2="-24" />
      </g>

      {/* Electric poles & sagging overhead wires */}
      <g fill="none">
        <path d="M292 362 V264 M276 274 H308 M280 288 H304" />
        <path d="M718 326 V246 M702 256 H734 M706 270 H730" />
        <path d="M1132 353 V258 M1116 268 H1148 M1120 282 H1144" />
        <path d="M1402 354 V266 M1388 276 H1416" />

        {/* Sagging catenary power wires */}
        <path d="M-10 286 Q140 318 278 274" opacity={0.65} />
        <path d="M306 274 Q510 314 704 256" opacity={0.65} />
        <path d="M302 288 Q505 328 708 270" opacity={0.5} />
        <path d="M732 256 Q925 304 1118 268" opacity={0.65} />
        <path d="M728 270 Q925 316 1122 282" opacity={0.5} />
        <path d="M1146 268 Q1270 302 1390 276" opacity={0.65} />
      </g>
    </motion.g>
  );
}

/** Foreground layer (0.50x parallax): crisp Lahore roofs, tanks, mumties, and solar arrays. */
export function FrontSkylineLayer({
  y,
  leftPanelSheen,
  centerPanelSheen,
  rightPanelSheen,
}: {
  y: MotionValue<number> | number;
  leftPanelSheen: MotionValue<number> | number;
  centerPanelSheen: MotionValue<number> | number;
  rightPanelSheen: MotionValue<number> | number;
}) {
  return (
    <motion.g
      id="rooftop-layer-front"
      style={{ y }}
      stroke="var(--skyline-stroke)"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Left foreground house with staircase mumty */}
      <path
        d="M-20 600 V404 L42 402 L44 372 L106 370 L108 402 L348 405 L350 434 L408 435 V600 Z"
        fill="var(--paper)"
      />
      <path d="M-10 415 L344 417" fill="none" opacity={0.45} />
      {/* Mumty door / vent slot */}
      <rect x="64" y="381" width="18" height="21" fill="var(--solar)" fillOpacity={0.12} />

      {/* Left foreground solar array (4 panels, x: 162..294) */}
      <g>
        <line x1="176" y1="403" x2="176" y2="391" />
        <line x1="274" y1="404" x2="274" y2="375" />
        <polygon
          points="160,393 280,362 298,376 178,405"
          fill="var(--solar)"
          fillOpacity={0.16}
        />
        <motion.polygon
          points="160,393 280,362 298,376 178,405"
          fill="var(--gold)"
          stroke="none"
          style={{ opacity: leftPanelSheen }}
        />
        <line x1="190" y1="385" x2="208" y2="398" />
        <line x1="220" y1="377" x2="238" y2="391" />
        <line x1="250" y1="370" x2="268" y2="383" />
        <line x1="169" y1="399" x2="289" y2="369" opacity={0.65} />
      </g>

      {/* Center foreground terrace (x: 392..888) */}
      <path
        d="M388 600 V418 L434 416 L436 392 L852 394 L855 426 L902 428 V600 Z"
        fill="var(--paper)"
      />
      <path d="M438 405 Q644 404 850 406" fill="none" opacity={0.45} />
      {/* Parapet coping blocks */}
      <line x1="510" y1="392" x2="510" y2="405" opacity={0.4} />
      <line x1="590" y1="393" x2="590" y2="405" opacity={0.4} />
      <line x1="795" y1="394" x2="795" y2="406" opacity={0.4} />

      {/* Center water tank with feed pipes */}
      <path d="M460 392 V379 M492 392 V379 M474 392 V380" fill="none" />
      <path
        d="M454 352 C454 347, 498 347, 498 352 V378 C498 380, 454 380, 454 378 Z"
        fill="var(--paper)"
      />
      <ellipse cx="476" cy="352" rx="22" ry="3.8" fill="var(--solar)" fillOpacity={0.14} />

      {/* Center satellite dish */}
      <g transform="translate(546, 393)">
        <line x1="0" y1="0" x2="0" y2="-15" />
        <path d="M-14 -24 Q0 -8 14 -20" fill="var(--paper)" />
        <line x1="-14" y1="-24" x2="14" y2="-20" opacity={0.6} />
        <line x1="1" y1="-16" x2="8" y2="-28" />
      </g>

      {/* Center flagship 6-panel solar array (x: 618..792) */}
      <g>
        <line x1="636" y1="393" x2="636" y2="379" />
        <line x1="704" y1="393" x2="704" y2="365" />
        <line x1="772" y1="393" x2="772" y2="352" />
        <polygon
          points="618,381 776,340 798,356 640,395"
          fill="var(--solar)"
          fillOpacity={0.18}
        />
        <motion.polygon
          points="618,381 776,340 798,356 640,395"
          fill="var(--gold)"
          stroke="none"
          style={{ opacity: centerPanelSheen }}
        />
        {/* Panel grid lines */}
        <line x1="644" y1="374" x2="666" y2="389" />
        <line x1="671" y1="367" x2="693" y2="382" />
        <line x1="697" y1="360" x2="719" y2="375" />
        <line x1="724" y1="354" x2="746" y2="369" />
        <line x1="750" y1="347" x2="772" y2="362" />
        <line x1="629" y1="388" x2="787" y2="348" opacity={0.65} />
      </g>

      {/* Right foreground terrace (x: 892..1460) */}
      <path
        d="M888 600 V420 L954 418 L956 388 L1284 386 L1286 364 L1362 362 L1364 402 L1460 400 V600 Z"
        fill="var(--paper)"
      />
      <path d="M958 399 Q1120 398 1284 397" fill="none" opacity={0.45} />
      {/* Right mumty window */}
      <rect x="1308" y="375" width="26" height="14" fill="var(--solar)" fillOpacity={0.12} />

      {/* Right foreground dish */}
      <g transform="translate(1018, 387)">
        <line x1="0" y1="0" x2="0" y2="-13" />
        <path d="M-12 -22 Q0 -8 12 -18" fill="var(--paper)" />
        <line x1="-12" y1="-22" x2="12" y2="-18" opacity={0.6} />
        <line x1="0" y1="-15" x2="6" y2="-26" />
      </g>

      {/* Right foreground solar array (x: 1094..1234) */}
      <g>
        <line x1="1112" y1="387" x2="1112" y2="375" />
        <line x1="1210" y1="386" x2="1210" y2="356" />
        <polygon
          points="1094,376 1216,345 1234,359 1112,389"
          fill="var(--solar)"
          fillOpacity={0.16}
        />
        <motion.polygon
          points="1094,376 1216,345 1234,359 1112,389"
          fill="var(--gold)"
          stroke="none"
          style={{ opacity: rightPanelSheen }}
        />
        <line x1="1124" y1="368" x2="1142" y2="381" />
        <line x1="1155" y1="360" x2="1173" y2="374" />
        <line x1="1185" y1="353" x2="1203" y2="366" />
        <line x1="1103" y1="382" x2="1225" y2="352" opacity={0.65} />
      </g>
    </motion.g>
  );
}
