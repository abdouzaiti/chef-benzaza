import React, { useEffect, useRef } from 'react';

interface RegisterSpiderJumpStickProps {
  stageRef: React.RefObject<HTMLDivElement | null>;
  portraitRef: React.RefObject<HTMLDivElement | null>;
  buttonSlotRef: React.RefObject<HTMLDivElement | null>;
  isRtl: boolean;
  onLanded: () => void;
}

const TOTAL_DURATION_MS = 3150;

function easeInOutQuad(x: number): number {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function easeInQuad(x: number): number {
  return x * x;
}

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * Animated introduction sequence for the Registration guide stick figure:
 * 1) Sprints across the top edge of the formation portrait
 * 2) Leaps & fires an emerald-green Spider-Man web thread ("khayt green")
 * 3) Swings smoothly across the gap onto the S'inscrire button
 * 4) Releases, falls flat onto the button with impact dust/stars, hops up
 *    and hands over seamlessly to StickFigureGuide ("Allez, inscrivez-vous !")
 */
export const RegisterSpiderJumpStick: React.FC<RegisterSpiderJumpStickProps> = ({
  stageRef,
  portraitRef,
  buttonSlotRef,
  isRtl,
  onLanded,
}) => {
  const charGroupRef = useRef<SVGGElement>(null);
  const torsoRef = useRef<SVGPathElement>(null);
  const headGroupRef = useRef<SVGGElement>(null);
  const legFrontHaloRef = useRef<SVGPathElement>(null);
  const legFrontInkRef = useRef<SVGPathElement>(null);
  const legBackHaloRef = useRef<SVGPathElement>(null);
  const legBackInkRef = useRef<SVGPathElement>(null);
  const armGripHaloRef = useRef<SVGPathElement>(null);
  const armGripInkRef = useRef<SVGPathElement>(null);
  const armFreeHaloRef = useRef<SVGPathElement>(null);
  const armFreeInkRef = useRef<SVGPathElement>(null);

  const webGroupRef = useRef<SVGGElement>(null);
  const webShadowRef = useRef<SVGPathElement>(null);
  const webCoreRef = useRef<SVGPathElement>(null);
  const webHighlightRef = useRef<SVGPathElement>(null);
  const webAnchorDotRef = useRef<SVGCircleElement>(null);

  const speedLinesRef = useRef<SVGGElement>(null);
  const impactGroupRef = useRef<SVGGElement>(null);
  const impactRingRef = useRef<SVGEllipseElement>(null);

  const onLandedRef = useRef(onLanded);
  onLandedRef.current = onLanded;

  useEffect(() => {
    const stageEl = stageRef.current;
    const picEl = portraitRef.current;
    const slotEl = buttonSlotRef.current;

    if (!stageEl || !picEl || !slotEl) {
      onLandedRef.current();
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onLandedRef.current();
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const picRect = picEl.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();

    // Match <StickFigureGuide compact /> visual proportion cleanly (~54x56px rendered)
    const scale = 0.72;

    // Starting sprint coordinates along top of the formation portrait frame
    const picTopY = picRect.top - stageRect.top + 1;
    const runStartX = isRtl
      ? picRect.left - stageRect.left + Math.min(82, picRect.width * 0.2)
      : picRect.right - stageRect.left - Math.min(82, picRect.width * 0.2);
    const runEndX = isRtl
      ? picRect.right - stageRect.left - Math.min(96, picRect.width * 0.24)
      : picRect.left - stageRect.left + Math.min(96, picRect.width * 0.24);

    // Exact landing foot position matching <StickFigureGuide compact /> at slotEl
    const targetX = isRtl
      ? slotRect.right - stageRect.left - 26
      : slotRect.left - stageRect.left + 26;
    const targetY = slotRect.top - stageRect.top + 54;

    // Facing direction (+1 = moving right, -1 = moving left)
    const dirSign = targetX >= runEndX ? 1 : -1;

    // Jump & release checkpoints
    const jumpStartX = runEndX;
    const jumpStartY = picTopY;
    const swingStartX = runEndX + dirSign * Math.min(36, Math.abs(targetX - runEndX) * 0.14);
    const swingStartY = picTopY - 26;
    const releaseX = targetX;
    const releaseY = targetY - 64;

    // Overhead green web ("khayt green") anchor sky coordinate
    const anchorX = swingStartX + (releaseX - swingStartX) * 0.48;
    const anchorY = Math.min(swingStartY, releaseY) - 116;

    let rafId = 0;
    const startTime = performance.now();

    const setPaths = (
      haloEl: SVGPathElement | null,
      inkEl: SVGPathElement | null,
      d: string
    ) => {
      if (haloEl) haloEl.setAttribute('d', d);
      if (inkEl) inkEl.setAttribute('d', d);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / TOTAL_DURATION_MS);

      let feetX = targetX;
      let feetY = targetY;
      let scaleX = dirSign * scale;
      let scaleY = scale;
      let bodyAngle = 0; // degrees, in facing frame (+ = leaning backward, - = leaning forward)

      // Default pose coords in local space (feet at y=0, facing +X)
      let torsoEnd = { x: 0, y: -40 };
      let headPos = { x: 0, y: -51 };
      let legFrontD = 'M 0 -24 L 8 -11 L 9 0';
      let legBackD = 'M 0 -24 L -8 -11 L -9 0';
      let armGripD = 'M 0 -36 L 10 -27 L 16 -18';
      let armFreeD = 'M 0 -36 L -10 -26 L -4 -18';

      // Grip hand coordinates in local space (relative to feet before scale/rotation)
      let localGripHand = { x: 14, y: -54 };
      let showWeb = false;
      let webReach = 1;
      let webOpacity = 1;
      let showSpeedLines = false;
      let impactProgress = -1;

      if (t < 0.30) {
        // PHASE 1: Sprint across top edge of the formation portrait
        const p = t / 0.30;
        const pEase = easeInOutQuad(p);
        feetX = runStartX + (runEndX - runStartX) * pEase;
        feetY = picTopY - Math.abs(Math.sin(p * Math.PI * 6)) * 3.5;
        bodyAngle = 14; // leaning forward in local +X
        showSpeedLines = p > 0.08;

        const stride = Math.sin(p * Math.PI * 7.5);
        const legF_kx = 7 + stride * 12;
        const legF_fx = 3 + stride * 18;
        const legF_fy = Math.min(0, -3 + stride * 4);
        const legB_kx = 2 - stride * 12;
        const legB_fx = -4 - stride * 17;
        const legB_fy = Math.min(0, -3 - stride * 4);

        torsoEnd = { x: 3, y: -39 };
        headPos = { x: 5, y: -49 };
        legFrontD = `M 0 -23 L ${legF_kx.toFixed(1)} -11 L ${legF_fx.toFixed(1)} ${legF_fy.toFixed(1)}`;
        legBackD = `M 0 -23 L ${legB_kx.toFixed(1)} -11 L ${legB_fx.toFixed(1)} ${legB_fy.toFixed(1)}`;

        const armSwing = stride * 13;
        armGripD = `M 2 -35 L ${(8 - armSwing * 0.5).toFixed(1)} -26 L ${(15 - armSwing).toFixed(1)} -29`;
        armFreeD = `M 2 -35 L ${(8 + armSwing * 0.5).toFixed(1)} -26 L ${(15 + armSwing).toFixed(1)} -29`;
      } else if (t < 0.39) {
        // PHASE 2: Leap off pic & fire emerald green web thread toward overhead sky anchor
        const p = (t - 0.30) / 0.09;
        const pEase = easeInOutQuad(p);
        feetX = jumpStartX + (swingStartX - jumpStartX) * pEase;
        feetY = jumpStartY + (swingStartY - jumpStartY) * Math.sin((p * Math.PI) / 2);
        bodyAngle = 22 * pEase;

        torsoEnd = { x: 2, y: -40 };
        headPos = { x: 4, y: -50 };
        legFrontD = 'M 0 -23 L 13 -16 L 8 -4';
        legBackD = 'M 0 -23 L -11 -13 L -17 -2';

        // Shoot green thread outward from outstretched wrist to anchor
        const rawGrip = { x: 12, y: -57 };
        localGripHand = rawGrip;
        armGripD = `M 2 -36 L 8 -47 L ${rawGrip.x} ${rawGrip.y}`;
        armFreeD = 'M 2 -36 L -12 -30 L -18 -20';

        showWeb = p > 0.12;
        webReach = Math.min(1, (p - 0.12) / 0.65);
        webOpacity = 1;
      } else if (t < 0.71) {
        // PHASE 3: Classic Spider-Man pendulum swing gripping the green thread
        const p = (t - 0.39) / 0.32;
        const pSmooth = p * p * (3 - 2 * p);
        const arcDip =
          Math.sin(Math.PI * p) *
          Math.min(82, Math.max(46, Math.abs(releaseX - swingStartX) * 0.2 + 34));

        feetX = swingStartX + (releaseX - swingStartX) * pSmooth;
        feetY = swingStartY + (releaseY - swingStartY) * pSmooth + arcDip;

        // Swings backward slightly at apex, tilts forward into dive at bottom
        bodyAngle = -14 + p * 34;
        showSpeedLines = true;

        // Classic Spider-Man tucked crouch pose mid-swing
        torsoEnd = { x: 1, y: -38 };
        headPos = { x: 4, y: -48 };
        legFrontD = 'M 0 -22 L 15 -19 L 6 -8';
        legBackD = 'M 0 -22 L -7 -10 L -14 0';
        localGripHand = { x: 11, y: -59 };
        armGripD = `M 1 -35 L 7 -47 L ${localGripHand.x} ${localGripHand.y}`;
        armFreeD = 'M 1 -35 L -13 -32 L -20 -24';

        showWeb = true;
        webReach = 1;
        webOpacity = 1;
      } else if (t < 0.82) {
        // PHASE 4A: Let go of green thread & freefall down onto S'inscrire button
        const p = (t - 0.71) / 0.11;
        const pFall = easeInQuad(p);
        feetX = releaseX;
        feetY = releaseY + (targetY - releaseY) * pFall;
        bodyAngle = 14 - p * 22;

        // Green web whips back upward & fades
        showWeb = p < 0.55;
        webReach = Math.max(0, 1 - p * 2.2);
        webOpacity = Math.max(0, 1 - p * 2);

        const flail = Math.sin(p * Math.PI * 3) * 5;
        torsoEnd = { x: 0, y: -40 };
        headPos = { x: 1, y: -51 };
        legFrontD = `M 0 -23 L ${(11 + flail).toFixed(1)} -12 L ${(13 + flail).toFixed(1)} -2`;
        legBackD = `M 0 -23 L ${(-11 - flail).toFixed(1)} -12 L ${(-13 - flail).toFixed(1)} -2`;
        armGripD = `M 0 -36 L 12 -46 L ${(16 + flail).toFixed(1)} -53`;
        armFreeD = `M 0 -36 L -12 -46 L ${(-16 - flail).toFixed(1)} -53`;
      } else if (t < 0.90) {
        // PHASE 4B: Fall / squash-splat right on top of S'inscrire!
        const p = (t - 0.82) / 0.08;
        const squash = Math.sin(p * Math.PI);
        feetX = targetX;
        feetY = targetY;
        bodyAngle = 38 * squash; // pitches forward onto hands & knees on button
        scaleY = scale * (1 - 0.42 * squash);
        scaleX = dirSign * scale * (1 + 0.24 * squash);

        torsoEnd = { x: 3, y: -35 };
        headPos = { x: 6, y: -45 };
        legFrontD = 'M 0 -21 L 12 -10 L 14 0';
        legBackD = 'M 0 -21 L -12 -9 L -16 0';
        armGripD = 'M 2 -33 L 14 -16 L 17 -1';
        armFreeD = 'M 2 -33 L -9 -17 L -13 -1';

        impactProgress = p;
      } else {
        // PHASE 4C: Scramble right back up onto feet matching StickFigureGuide
        const p = (t - 0.90) / 0.10;
        const pUp = easeOutBack(p);
        // Settle horizontal orientation smoothly toward normal StickFigureGuide orientation
        const finalFacing = isRtl ? -1 : 1;
        const startFacing = dirSign;
        const blendFacing =
          p < 0.45 ? startFacing : finalFacing;

        feetX = targetX;
        feetY = targetY - Math.sin(p * Math.PI) * 7;
        bodyAngle = (1 - Math.min(1, pUp)) * 12;
        scaleX = blendFacing * scale;
        scaleY = scale;

        torsoEnd = { x: 0, y: -40 };
        headPos = { x: 0, y: -51 };
        legFrontD = 'M 0 -24 L 9 -11 L 9 0';
        legBackD = 'M 0 -24 L -9 -11 L -9 0';
        // Raises hand slightly ready to point/invite user to S'inscrire
        armGripD = 'M 0 -36 L 14 -24 L 19 -10';
        armFreeD = 'M 0 -36 L -12 -42 L -17 -54';
      }

      // Apply character transform
      if (charGroupRef.current) {
        charGroupRef.current.setAttribute(
          'transform',
          `translate(${feetX.toFixed(1)}, ${feetY.toFixed(1)}) scale(${scaleX.toFixed(
            3
          )}, ${scaleY.toFixed(3)}) rotate(${bodyAngle.toFixed(1)})`
        );
      }

      // Apply limb & torso geometry
      const torsoD = `M 0 -23 L ${torsoEnd.x.toFixed(1)} ${torsoEnd.y.toFixed(1)}`;
      if (torsoRef.current) {
        torsoRef.current.setAttribute('d', torsoD);
        const haloTorso = torsoRef.current.previousElementSibling as SVGPathElement | null;
        if (haloTorso) haloTorso.setAttribute('d', torsoD);
      }
      if (headGroupRef.current) {
        headGroupRef.current.setAttribute(
          'transform',
          `translate(${headPos.x.toFixed(1)}, ${headPos.y.toFixed(1)})`
        );
      }

      setPaths(legBackHaloRef.current, legBackInkRef.current, legBackD);
      setPaths(legFrontHaloRef.current, legFrontInkRef.current, legFrontD);
      setPaths(armFreeHaloRef.current, armFreeInkRef.current, armFreeD);
      setPaths(armGripHaloRef.current, armGripInkRef.current, armGripD);

      if (speedLinesRef.current) {
        speedLinesRef.current.style.opacity = showSpeedLines ? '0.85' : '0';
      }

      // Update dynamic green Spider-Man web thread ("khayt green")
      if (webGroupRef.current) {
        if (showWeb && webReach > 0.02) {
          // Convert localGripHand (feet-relative) to stage world coords matching scale + rotation
          const rad = (bodyAngle * Math.PI) / 180;
          const cosA = Math.cos(rad);
          const sinA = Math.sin(rad);
          const rotX = localGripHand.x * cosA - localGripHand.y * sinA;
          const rotY = localGripHand.x * sinA + localGripHand.y * cosA;
          const handWorldX = feetX + rotX * scaleX;
          const handWorldY = feetY + rotY * scaleY;

          const endX = handWorldX + (anchorX - handWorldX) * webReach;
          const endY = handWorldY + (anchorY - handWorldY) * webReach;
          const midX = (handWorldX + endX) / 2;
          const midY = (handWorldY + endY) / 2 + (1 - webReach) * 8;
          const webD = `M ${handWorldX.toFixed(1)} ${handWorldY.toFixed(1)} Q ${midX.toFixed(
            1
          )} ${midY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;

          webGroupRef.current.style.opacity = String(webOpacity);
          webShadowRef.current?.setAttribute('d', webD);
          webCoreRef.current?.setAttribute('d', webD);
          webHighlightRef.current?.setAttribute('d', webD);

          if (webAnchorDotRef.current) {
            webAnchorDotRef.current.setAttribute('cx', endX.toFixed(1));
            webAnchorDotRef.current.setAttribute('cy', endY.toFixed(1));
          }
        } else {
          webGroupRef.current.style.opacity = '0';
        }
      }

      // Impact puff ring & dizzy stars right on the S'inscrire button edge
      if (impactGroupRef.current && impactRingRef.current) {
        if (impactProgress >= 0) {
          impactGroupRef.current.style.opacity = String(
            Math.max(0, 1 - impactProgress * 0.9)
          );
          impactGroupRef.current.setAttribute(
            'transform',
            `translate(${targetX.toFixed(1)}, ${targetY.toFixed(1)})`
          );
          impactRingRef.current.setAttribute(
            'rx',
            (10 + impactProgress * 22).toFixed(1)
          );
        } else {
          impactGroupRef.current.style.opacity = '0';
        }
      }

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        onLandedRef.current();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [stageRef, portraitRef, buttonSlotRef, isRtl]);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 w-full h-full z-40 overflow-visible"
    >
      {/* Green Spider-Man Web Thread ("khayt green") dynamically locked to wrist */}
      <g ref={webGroupRef} style={{ opacity: 0 }}>
        {/* Crisp dark outline so green web pops sharply over light cream OR dark green */}
        <path
          ref={webShadowRef}
          d="M 0 0 L 0 0"
          fill="none"
          stroke="#0A261E"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        {/* Main vivid emerald-green thread */}
        <path
          ref={webCoreRef}
          d="M 0 0 L 0 0"
          fill="none"
          stroke="#16A34A"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Bright mint highlight core */}
        <path
          ref={webHighlightRef}
          d="M 0 0 L 0 0"
          fill="none"
          stroke="#86EFAC"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Green web sky anchor knot */}
        <circle
          ref={webAnchorDotRef}
          cx="0"
          cy="0"
          r="3.8"
          fill="#22C55E"
          stroke="#0A261E"
          strokeWidth="1.4"
        />
      </g>

      {/* Landing thud ring + gold dizzy stars when falling onto S'inscrire */}
      <g ref={impactGroupRef} style={{ opacity: 0 }}>
        <ellipse
          ref={impactRingRef}
          cx="0"
          cy="-2"
          rx="12"
          ry="4.5"
          fill="none"
          stroke="#B99A53"
          strokeWidth="2"
        />
        <path
          d="M -18 -20 L -14 -24 M -14 -20 L -18 -24"
          stroke="#B99A53"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 16 -24 L 20 -28 M 20 -24 L 16 -28"
          stroke="#F6F4ED"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Dynamic Running / Spider-Swinging / Falling Stick Figure */}
      <g ref={charGroupRef}>
        {/* Motion streaks trailing behind */}
        <g ref={speedLinesRef} style={{ opacity: 0 }}>
          <line
            x1="-22"
            y1="-38"
            x2="-36"
            y2="-38"
            stroke="#B99A53"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="-18"
            y1="-25"
            x2="-32"
            y2="-25"
            stroke="#22C55E"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Back Leg */}
        <path
          ref={legBackHaloRef}
          d="M 0 -24 L -8 -11 L -9 0"
          stroke="#0A261E"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          ref={legBackInkRef}
          d="M 0 -24 L -8 -11 L -9 0"
          stroke="#F6F4ED"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Free Arm */}
        <path
          ref={armFreeHaloRef}
          d="M 0 -36 L -10 -26 L -4 -18"
          stroke="#0A261E"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          ref={armFreeInkRef}
          d="M 0 -36 L -10 -26 L -4 -18"
          stroke="#F6F4ED"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Torso (halo sibling then ink ref) */}
        <path
          d="M 0 -23 L 0 -40"
          stroke="#0A261E"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          ref={torsoRef}
          d="M 0 -23 L 0 -40"
          stroke="#F6F4ED"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Front Leg */}
        <path
          ref={legFrontHaloRef}
          d="M 0 -24 L 8 -11 L 9 0"
          stroke="#0A261E"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          ref={legFrontInkRef}
          d="M 0 -24 L 8 -11 L 9 0"
          stroke="#F6F4ED"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Gripping Web-Shooting Arm */}
        <path
          ref={armGripHaloRef}
          d="M 0 -36 L 10 -27 L 16 -18"
          stroke="#0A261E"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          ref={armGripInkRef}
          d="M 0 -36 L 10 -27 L 16 -18"
          stroke="#F6F4ED"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Head & Chef Toque */}
        <g ref={headGroupRef} transform="translate(0, -51)">
          <circle
            cx="0"
            cy="0"
            r="7.8"
            fill="#103B30"
            stroke="#F6F4ED"
            strokeWidth="3"
          />
          <circle cx="3" cy="-1" r="1.2" fill="#F6F4ED" />
          <path
            d="M -8 -6 C -11 -14, -3 -19, 0 -17 C 3 -19, 11 -14, 8 -6 Z"
            fill="#FFFFFF"
            stroke="#0A261E"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect x="-7" y="-8" width="14" height="3.2" rx="0.8" fill="#B99A53" />
        </g>
      </g>
    </svg>
  );
};
