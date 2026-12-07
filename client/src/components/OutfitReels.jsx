import React, { useEffect, useRef, useState } from "react";
import { api } from "../services/api";
import { formatDT } from "../utils/format";

const ROWS = ["tops", "bottoms", "shoes"];
const wrap = (value, length) => ((value % length) + length) % length;
const distance = (value, length) => wrap(value + length / 2, length) - length / 2;

function Reel({ items, category, selected, onSelect }) {
  const root = useRef(null);
  const position = useRef(selected);
  const target = useRef(selected);
  const drag = useRef(null);
  const clickBlocked = useRef(false);
  const [view, setView] = useState(selected);
  const [width, setWidth] = useState(1000);
  const [reduced, setReduced] = useState(false);
  const count = items.length;
  const step = Math.max(120, Math.min(300, width * 0.26));

  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const obs = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    obs.observe(root.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!count || drag.current) return;
    const cur = position.current;
    const delta = distance(selected - cur, count);
    target.current = cur + delta;
    if (reduced) {
      position.current = target.current;
      setView(target.current);
    }
  }, [selected, count, reduced]);

  useEffect(() => {
    let frame;
    let prev = performance.now();
    const tick = (now) => {
      const elapsed = Math.min(40, now - prev);
      prev = now;
      if (!drag.current) {
        const delta = target.current - position.current;
        position.current += delta * (1 - Math.exp(-elapsed / 120));
        if (Math.abs(delta) < 0.001) position.current = target.current;
        if (count && Math.abs(target.current - position.current) < 0.001) {
          position.current = wrap(position.current, count);
          target.current = position.current;
        }
      }
      setView(position.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [count]);

  function finish(event, cancelled = false) {
    const state = drag.current;
    if (!state) return;
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
    const projected = position.current + (cancelled ? 0 : state.velocity * 160);
    target.current = Math.round(projected);
    onSelect(wrap(target.current, count));
  }

  return (
    <div
      ref={root}
      role="group"
      aria-label={category + " reel"}
      className="relative min-h-0 flex-1 touch-pan-y overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff6b35]/50"
      tabIndex={count ? 0 : -1}
      onKeyDown={(event) => {
        if (!count || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        onSelect(wrap(selected + (event.key === "ArrowRight" ? 1 : -1), count));
      }}
      onPointerDown={(event) => {
        if (!count || (event.pointerType === "mouse" && event.button !== 0)) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        clickBlocked.current = false;
        drag.current = { x: event.clientX, start: event.clientX, time: performance.now(), velocity: 0 };
      }}
      onPointerMove={(event) => {
        const state = drag.current;
        if (!state) return;
        const now = performance.now();
        const delta = -(event.clientX - state.x) / step;
        state.velocity = delta / Math.max(1, now - state.time);
        if (Math.abs(event.clientX - state.start) > 5) clickBlocked.current = true;
        position.current += delta;
        state.x = event.clientX;
        state.time = now;
      }}
      onPointerUp={(event) => finish(event)}
      onPointerCancel={(event) => finish(event, true)}
      onLostPointerCapture={(event) => finish(event, true)}
    >
      {!count && (
        <p className="grid h-full place-items-center text-xs font-mono uppercase tracking-wider text-gray-500">
          No {category} available
        </p>
      )}
      {items.map((item, index) => {
        const d = distance(index - view, count);
        if (Math.abs(d * step) > width / 2 + step) return null;
        const active = index === selected;
        return (
          <button
            key={item.id || item.name + index}
            type="button"
            tabIndex={-1}
            aria-label={"Select " + item.name}
            aria-pressed={active}
            onClick={() => {
              if (clickBlocked.current) return;
              if (active && item.href) {
                window.location.href = item.href;
                return;
              }
              onSelect(index);
            }}
            className="absolute left-1/2 top-1/2 flex h-[92%] w-[34%] max-w-[300px] -translate-x-1/2 -translate-y-1/2 cursor-grab flex-col items-center justify-center border-0 bg-transparent p-2 active:cursor-grabbing"
            style={{
              transform:
                "translate(calc(-50% + " + d * step + "px), calc(-50% + " +
                Math.abs(d) ** 2 * 14 + "px)) rotate(" + d * 6 + "deg) scale(" +
                Math.max(0.6, 1 - Math.abs(d) * 0.13) + ")",
              opacity: Math.max(0, 1 - Math.abs(d) * 0.28),
              filter: "blur(" + Math.abs(d) * 2 + "px)",
              zIndex: 10 - Math.round(Math.abs(d)),
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              draggable={false}
              className="pointer-events-none h-[78%] w-full select-none object-contain"
            />
            <span
              className={
                "mt-1 max-w-full truncate border px-3 py-1 font-mono text-[10px] uppercase tracking-wider " +
                (active
                  ? "border-[#ff6b35] text-[#ff6b35] bg-[#ff6b35]/5"
                  : "border-gray-800 text-gray-400 bg-[#0f0f0f]/80")
              }
            >
              {item.name} · {formatDT(item.price)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function OutfitReelsInner({ products, onAddLook }) {
  const [gender, setGender] = useState("women");
  const [selection, setSelection] = useState({ tops: 0, bottoms: 0, shoes: 0 });
  const [announcement, setAnnouncement] = useState("");

  const lists = Object.fromEntries(
    ROWS.map((row) => [
      row,
      (products[row] || []).filter(
        (item) => !item.fit || item.fit === "any" || item.fit === gender
      ),
    ])
  );
  const current = ROWS.map(
    (row) => lists[row][wrap(selection[row], lists[row].length)]
  ).filter(Boolean);
  const total = current.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const canAdd = current.length === 3;

  function addLook() {
    if (!canAdd) return;
    if (onAddLook) onAddLook(current);
    setAnnouncement("Three pieces added to your bag.");
  }

  return (
    <section className="relative isolate flex h-[100svh] min-h-[700px] w-full flex-col overflow-hidden bg-[#0a0a0a] text-white">
      <div className="relative flex min-h-0 flex-1 flex-col pb-4 pt-24">
        {ROWS.map((row) => (
          <Reel
            key={gender + row}
            category={row}
            items={lists[row]}
            selected={lists[row].length ? wrap(selection[row], lists[row].length) : 0}
            onSelect={(index) => {
              setSelection((prev) => ({ ...prev, [row]: index }));
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-gray-800 px-5 py-5 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="flex border border-gray-800" aria-label="Outfit category">
            {["women", "men"].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={gender === value}
                onClick={() => {
                  setGender(value);
                  setSelection({ tops: 0, bottoms: 0, shoes: 0 });
                }}
                className={
                  "px-4 py-2 font-mono text-xs uppercase tracking-wider transition " +
                  (gender === value
                    ? "bg-[#ff6b35] text-black"
                    : "text-gray-400 hover:text-[#ff6b35]")
                }
              >
                {value}
              </button>
            ))}
          </div>
          <p className="hidden text-xs font-mono uppercase tracking-wider text-gray-600 lg:block">
            Drag any row to restyle
          </p>
        </div>

        <div className="flex items-center gap-5">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-gray-600">
              The look
            </span>
            <span className="font-mono tabular-nums text-[#ff6b35]">
              {formatDT(total)}
            </span>
          </div>
          <button
            type="button"
            disabled={!canAdd}
            onClick={addLook}
            className="bg-[#ff6b35] px-6 py-3 font-mono text-sm font-black uppercase tracking-wider text-black border-2 border-[#ff6b35] hover:bg-transparent hover:text-[#ff6b35] transition disabled:opacity-40"
          >
            Add the look
          </button>
        </div>
      </div>
      <p className="sr-only" role="status">{announcement}</p>
    </section>
  );
}

export default function OutfitReels({ onAddLook }) {
  const [products, setProducts] = useState(null);
  useEffect(() => {
    api
      .get("/products/outfit-reels")
      .then((r) => setProducts(r.data))
      .catch(() => setProducts({ tops: [], bottoms: [], shoes: [] }));
  }, []);
  if (!products) return null;
  return <OutfitReelsInner products={products} onAddLook={onAddLook} />;
}