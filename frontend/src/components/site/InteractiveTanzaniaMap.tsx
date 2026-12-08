'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { projectMapSpots, type ProjectMapSpot } from '@/lib/project-map';
import styles from './InteractiveTanzaniaMap.module.css';

type View = { scale: number; x: number; y: number };
type Drag = { id: number; x: number; y: number; view: View; moved: boolean };
const initialView: View = { scale: 1, x: 0, y: 0 };
const maxZoom = 4;
const clamp = (value: number, minimum: number, maximum: number) => Math.min(maximum, Math.max(minimum, value));

export function InteractiveTanzaniaMap({ onProjectSelect, onProjectPreview, onProjectOpen, selectedSpotId, selectionId }: {
  onProjectSelect: (spot: ProjectMapSpot) => void;
  onProjectPreview: (spot: ProjectMapSpot | null) => void;
  onProjectOpen: (spot: ProjectMapSpot) => void;
  selectedSpotId?: string;
  selectionId: string;
}) {
  const [view, setView] = useState<View>(initialView);
  const [dragging, setDragging] = useState(false);
  const viewRef = useRef(view);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<Drag | null>(null);
  const lastTap = useRef<{ x: number; y: number; time: number } | null>(null);
  const lastTouchZoom = useRef(0);
  const lastProjectTap = useRef<{ id: string; x: number; y: number; time: number } | null>(null);
  const lastTouchProjectOpen = useRef(0);
  const instructionsId = useId();

  function updateView(next: View) {
    const scale = clamp(next.scale, 1, maxZoom);
    const bounded = { scale, x: clamp(next.x, 1 - scale, 0), y: clamp(next.y, 1 - scale, 0) };
    viewRef.current = bounded;
    setView(bounded);
  }

  function reset() {
    updateView(initialView);
    lastTap.current = null;
  }

  function zoomAt(x: number, y: number, scale: number) {
    const current = viewRef.current;
    const nextScale = clamp(scale, 1, maxZoom);
    // Bring the chosen point toward the centre, keeping the image inside its frame.
    updateView({ scale: nextScale, x: 0.5 - ((x - current.x) / current.scale) * nextScale, y: 0.5 - ((y - current.y) / current.scale) * nextScale });
  }

  function zoomAtPointer(clientX: number, clientY: number) {
    const box = viewportRef.current?.getBoundingClientRect();
    if (!box) return;
    if (viewRef.current.scale >= maxZoom) reset();
    else zoomAt((clientX - box.left) / box.width, (clientY - box.top) / box.height, viewRef.current.scale * 2);
  }

  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    // Let project buttons select a location without the map capturing their pointer.
    if (event.target instanceof Element && event.target.closest('[data-project-spot]')) {
      lastTap.current = null;
      return;
    }
    lastProjectTap.current = null;
    // Simultaneous contacts must not count as consecutive taps.
    if (dragRef.current) {
      dragRef.current = null;
      lastTap.current = null;
      setDragging(false);
      return;
    }
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, view: viewRef.current, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
    if (viewRef.current.scale > 1) {
      setDragging(true);
    }
  }

  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) drag.moved = true;
    if (drag.view.scale > 1 && drag.moved) {
      const box = event.currentTarget.getBoundingClientRect();
      updateView({ scale: drag.view.scale, x: drag.view.x + dx / box.width, y: drag.view.y + dy / box.height });
    }
  }

  function pointerUp(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (event.pointerType !== 'touch' || drag.moved) {
      lastTap.current = null;
      return;
    }
    const now = Date.now();
    const previous = lastTap.current;
    if (previous && now - previous.time < 350 && Math.hypot(event.clientX - previous.x, event.clientY - previous.y) < 28) {
      event.preventDefault();
      lastTap.current = null;
      lastTouchZoom.current = now;
      zoomAtPointer(event.clientX, event.clientY);
    } else {
      lastTap.current = { x: event.clientX, y: event.clientY, time: now };
    }
  }

  function keyboardMove(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const current = viewRef.current;
    switch (event.key) {
      case '+': case '=': zoomAt(0.5, 0.5, current.scale * 1.5); break;
      case '-': zoomAt(0.5, 0.5, current.scale / 1.5); break;
      case 'Home': case '0': case 'Escape': reset(); break;
      case 'ArrowLeft': updateView({ ...current, x: current.x + 0.12 }); break;
      case 'ArrowRight': updateView({ ...current, x: current.x - 0.12 }); break;
      case 'ArrowUp': updateView({ ...current, y: current.y + 0.12 }); break;
      case 'ArrowDown': updateView({ ...current, y: current.y - 0.12 }); break;
      default: return;
    }
    event.preventDefault();
  }

  return <figure className={styles.map} aria-label="Tanzania map" data-testid="interactive-tanzania-map">
    <div ref={viewportRef} className={`${styles.viewport} ${view.scale > 1 ? styles.zoomed : ''}`} role="region" aria-label="Interactive map of Tanzania" aria-describedby={instructionsId} tabIndex={0} title="Double-click or double-tap to zoom; drag to explore. Repeat at full zoom to reset."
      data-testid="map-viewport" data-zoom={view.scale} data-pan-x={view.x} data-pan-y={view.y}
      onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp}
      onPointerCancel={() => { dragRef.current = null; lastTap.current = null; setDragging(false); }}
      onLostPointerCapture={() => { dragRef.current = null; setDragging(false); }}
      onDoubleClick={event => {
        if (event.target instanceof Element && event.target.closest('[data-project-spot]')) return;
        if (Date.now() - lastTouchZoom.current < 600) return;
        event.preventDefault();
        zoomAtPointer(event.clientX, event.clientY);
      }} onKeyDown={keyboardMove}>
      <div className={`${styles.stage} ${dragging ? styles.dragging : ''}`} style={{ transform: `translate(${view.x * 100}%, ${view.y * 100}%) scale(${view.scale})` }}>
        <img className={styles.image} src="/media/maps/tanzania-political-map-464b2a-original.png" width={1200} height={1374} alt="Tanzania and neighboring Kenya, Uganda, Rwanda, Burundi, DR Congo, Zambia, Malawi and Mozambique, with towns, parks, lakes and roads" draggable={false} />
        <svg className={styles.locations} role="group" aria-label="FAE project locations" style={{ '--inverse-zoom': 1 / view.scale } as CSSProperties}>
          {projectMapSpots.map(spot => {
            const [x, y] = spot.point;
            // Keep callouts readable and close to their dots at every zoom level.
            const labelX = x + (spot.labelPoint[0] - x) / view.scale;
            const labelY = y + (spot.labelPoint[1] - y) / view.scale;
            return <g key={spot.id}>
              <line className={styles.leaderHalo} x1={`${x / 12}%`} y1={`${y / 13.74}%`} x2={`${labelX / 12}%`} y2={`${labelY / 13.74}%`} />
              <line className={styles.leader} x1={`${x / 12}%`} y1={`${y / 13.74}%`} x2={`${labelX / 12}%`} y2={`${labelY / 13.74}%`} />
              <g role="button" className={styles.spot} data-project-spot={spot.id} aria-label={`Select ${spot.label} project. ${spot.locationNote}`} aria-pressed={selectedSpotId === spot.id} aria-controls={selectionId} tabIndex={0}
                onPointerEnter={event => { if (event.pointerType !== 'touch') onProjectPreview(spot); }}
                onPointerLeave={event => { if (event.pointerType !== 'touch') onProjectPreview(null); }}
                onClick={() => onProjectSelect(spot)}
                onDoubleClick={event => {
                  event.preventDefault();
                  event.stopPropagation();
                  if (Date.now() - lastTouchProjectOpen.current >= 600) onProjectOpen(spot);
                }}
                onPointerUp={event => {
                  if (event.pointerType !== 'touch') return;
                  const now = Date.now();
                  const previous = lastProjectTap.current;
                  if (previous?.id === spot.id && now - previous.time < 350 && Math.hypot(event.clientX - previous.x, event.clientY - previous.y) < 28) {
                    event.preventDefault();
                    lastProjectTap.current = null;
                    lastTouchProjectOpen.current = now;
                    onProjectOpen(spot);
                  } else {
                    lastProjectTap.current = { id: spot.id, x: event.clientX, y: event.clientY, time: now };
                  }
                }}
                onPointerCancel={() => { lastProjectTap.current = null; }}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onProjectSelect(spot);
                  }
                }}
                onFocus={event => {
                  if (!event.currentTarget.matches(':focus-visible')) return;
                  onProjectPreview(spot);
                  if (viewRef.current.scale === 1) return;
                  const current = viewRef.current;
                  zoomAt(current.x + x / 1200 * current.scale, current.y + y / 1374 * current.scale, current.scale);
                }} onBlur={() => onProjectPreview(null)}>
                <title>{`${spot.project.name}: ${spot.locationNote} Click to keep its link; double-click to visit.`}</title>
                <circle className={styles.spotHalo} cx={`${x / 12}%`} cy={`${y / 13.74}%`} r={10 / view.scale} />
                <circle className={styles.spotDot} cx={`${x / 12}%`} cy={`${y / 13.74}%`} r={5 / view.scale} />
                <circle className={styles.hitTarget} cx={`${x / 12}%`} cy={`${y / 13.74}%`} r={14 / view.scale} />
                <foreignObject x={`${labelX / 12}%`} y={`${labelY / 13.74}%`} width="1" height="1" className={styles.labelAnchor}>
                  <span className={styles.spotLabel}>{spot.label}</span>
                </foreignObject>
              </g>
            </g>;
          })}
        </svg>
      </div>
    </div>
    <span id={instructionsId} className={styles.srOnly}>Hover or focus a location to preview its project link. Click, tap, Enter or Space keeps the link in the hero project button with Click here. Double-click or double-tap a location to open its project page. Double-click or double-tap the map background to zoom. Drag when zoomed. Repeat at maximum zoom to return to the full map. Keyboard: Tab to locations, plus and minus to zoom, arrow keys to pan, Home or Escape to reset.</span>
    <figcaption className={styles.credit}><span className={styles.hint}>Hover to preview · Click to keep the link · Double-click to visit. Locations approximate.</span>Map: <a href="https://nationsonline.org/oneworld/map/tanzania-political-map.htm" target="_blank" rel="noopener noreferrer">Nations Online Project</a> · Locations: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></figcaption>
  </figure>;
}
