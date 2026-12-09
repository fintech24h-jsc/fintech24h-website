import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// A themed replacement for the native <select> in the lead form. On phones the
// native picker is an OS-styled sheet we cannot style; this one is a glass
// bottom sheet (desktop: a glass dropdown under the field). Keyboard, screen
// reader and light/dark theme friendly.

interface GlassSelectProps {
  id: string;
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  onChange: (value: string) => void;
}

interface Pos {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  maxHeight: number;
}

export default function GlassSelect({ id, label, value, options, placeholder, onChange }: GlassSelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [pos, setPos] = useState<Pos | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const place = () => {
    const el = triggerRef.current;
    if (!el) return;
    const isMobile = window.matchMedia('(max-width: 639px)').matches;
    setMobile(isMobile);
    if (isMobile) {
      setPos(null);
      return;
    }
    const r = el.getBoundingClientRect();
    const want = Math.min(options.length * 46 + 12, 320);
    const below = window.innerHeight - r.bottom - 12;
    const openUp = below < want && r.top > below;
    setPos(
      openUp
        ? { left: r.left, width: r.width, bottom: window.innerHeight - r.top + 8, maxHeight: Math.min(want, r.top - 16) }
        : { left: r.left, width: r.width, top: r.bottom + 8, maxHeight: Math.min(want, Math.max(below, 160)) }
    );
  };

  const show = () => {
    place();
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  const choose = (v: string) => {
    onChange(v);
    close();
  };

  // Lock page scroll behind the phone sheet; keep the dropdown glued to the field.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    if (mobile) document.body.style.overflow = 'hidden';
    const onMove = () => place();
    window.addEventListener('resize', onMove);
    window.addEventListener('scroll', onMove, true);
    listRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('resize', onMove);
      window.removeEventListener('scroll', onMove, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, mobile]);

  // Keep the keyboard-active row in view.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const onTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      show();
    }
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => (i + 1) % options.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => (i - 1 + options.length) % options.length); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(options.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(options[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') { close(false); }
  };

  const panelStyle: React.CSSProperties = mobile || !pos
    ? {}
    : { left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxHeight };

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? close() : show())}
        onKeyDown={onTriggerKey}
        className={`w-full min-h-[44px] flex items-center justify-between gap-3 text-left bg-[var(--surface-soft)] border rounded-lg px-3 py-2.5 text-sm font-body shadow-inner backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:border-[var(--border-accent)] focus-visible:bg-[var(--surface-hover)] ${open ? 'border-[var(--border-hover)] bg-[var(--surface-hover)]' : 'border-[var(--border-default)]'}`}
      >
        <span className={value ? 'text-[var(--text-primary)] truncate' : 'text-[var(--text-muted)] truncate'}>{value || placeholder}</span>
        <svg className={`w-4 h-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[998]">
          <div className="gs-backdrop absolute inset-0 bg-black/55 sm:bg-transparent" onClick={() => close()} aria-hidden="true" />
          <div
            className="gs-panel absolute inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-auto flex flex-col overflow-hidden rounded-t-[28px] sm:rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-primary)] shadow-[0_-20px_60px_rgba(0,0,0,0.45)] sm:shadow-[0_20px_50px_rgba(0,0,0,0.35)] max-h-[78vh] sm:max-h-none"
            style={panelStyle}
          >
            <div className="sm:hidden flex flex-col items-center pt-2.5" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-[var(--border-hover)]" />
            </div>
            <div className="sm:hidden flex items-center justify-between px-5 pt-3 pb-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">{label}</span>
              <button type="button" onClick={() => close()} aria-label="Close" className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-soft)]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label={label}
              tabIndex={-1}
              aria-activedescendant={`${listId}-${active}`}
              onKeyDown={onListKey}
              className="overflow-y-auto overscroll-contain p-2 sm:p-1.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-1.5 focus:outline-none"
            >
              {options.map((o, i) => {
                const selected = o === value;
                return (
                  <li
                    key={o}
                    id={`${listId}-${i}`}
                    data-i={i}
                    role="option"
                    aria-selected={selected}
                    onClick={() => choose(o)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center justify-between gap-3 min-h-[54px] sm:min-h-[44px] px-4 rounded-xl cursor-pointer font-body text-[16px] sm:text-sm transition-colors duration-150 ${selected ? 'text-[var(--text-primary)] font-medium bg-[var(--surface-hover)]' : 'text-[var(--text-secondary)]'} ${active === i && !selected ? 'bg-[var(--surface-soft)] text-[var(--text-primary)]' : ''}`}
                  >
                    <span>{o}</span>
                    {selected && (
                      <svg className="w-[18px] h-[18px] shrink-0 text-[var(--text-primary)]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
