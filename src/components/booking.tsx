"use client";

import { ArrowUpRight, Check, ChevronDown, Phone, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentPropsWithoutRef, type FormEvent, type ReactNode } from "react";
import { bookingDateLimits, salon, services, timePreferences, type ServiceId } from "@/lib/salon";
import { Glimmer } from "./brand";

type BookingState = { kind: "idle" | "saving" | "saved" } | { kind: "error"; message: string };
const BookingContext = createContext<(service?: ServiceId) => void>(() => {});

export function BookingButton({ service, ...props }: Omit<ComponentPropsWithoutRef<"button">, "onClick" | "type"> & { service?: ServiceId }) {
  const openBooking = useContext(BookingContext);
  return <button type="button" onClick={() => openBooking(service)} {...props} />;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = useRef<AbortController | null>(null);
  const [open, setOpen] = useState(false);
  const [selection, setSelection] = useState<ServiceId | "">("");
  const [limits, setLimits] = useState({ min: "", max: "" });
  const [state, setState] = useState<BookingState>({ kind: "idle" });

  const openBooking = useCallback((service?: ServiceId) => {
    setSelection(service ?? "");
    setLimits(bookingDateLimits());
    setState({ kind: "idle" });
    setOpen(true);
  }, []);

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  function closeBooking() {
    dialog.current?.close();
  }

  function onClose() {
    pending.current?.abort();
    pending.current = null;
    setOpen(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const payload = Object.fromEntries(new FormData(event.currentTarget));
    const controller = new AbortController();
    pending.current = controller;
    setState({ kind: "saving" });

    try {
      const result = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (result.ok) {
        setState({ kind: "saved" });
        return;
      }
      const data = await result.json();
      setState({ kind: "error", message: typeof data.error === "string" ? data.error : "Please check your details and try again." });
    } catch {
      if (!controller.signal.aborted) {
        setState({ kind: "error", message: "Couldn’t save your request. Please try again or call the salon." });
      }
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }

  return (
    <BookingContext.Provider value={openBooking}>
      {children}
      <dialog
        className="booking-dialog"
        ref={dialog}
        aria-labelledby="booking-title"
        aria-describedby="booking-description"
        onClose={onClose}
        onClick={(event) => { if (event.target === event.currentTarget) closeBooking(); }}
      >
        {open && (
          <div className="booking-content">
            <button type="button" className="booking-close" onClick={closeBooking} aria-label="Close booking form"><X size={21} /></button>
            {state.kind === "saved" ? (
              <div className="booking-success" aria-live="polite">
                <span className="success-icon"><Check size={25} /></span>
                <h2 id="booking-title">Request saved.</h2>
                <p id="booking-description">Your preferences have been saved. Give the salon a call to check availability and confirm your appointment.</p>
                <a className="button button--primary" href={salon.phoneHref}><Phone size={16} aria-hidden="true" /> {salon.phone}</a>
                <button type="button" className="booking-return" onClick={closeBooking}>Back to the site</button>
              </div>
            ) : (
              <>
                <p className="eyebrow booking-kicker"><Glimmer width="12" height="12" /> A little time for you</p>
                <h2 id="booking-title">Book a visit.</h2>
                <p id="booking-description">Save your preferred date and service, then call us to confirm availability.</p>
                <form onSubmit={submit} className="booking-form">
                  <div className="form-grid">
                    <label className="form-field form-field--wide">
                      Service
                      <span className="select-wrap">
                        <select name="service" defaultValue={selection} required>
                          <option value="" disabled>Choose a service</option>
                          {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                        </select>
                        <ChevronDown size={16} aria-hidden="true" />
                      </span>
                    </label>
                    <label className="form-field">
                      Preferred date
                      <input type="date" name="preferredDate" min={limits.min} max={limits.max} required />
                    </label>
                    <label className="form-field">
                      Time preference
                      <span className="select-wrap">
                        <select name="preferredTime" defaultValue="flexible">
                          {timePreferences.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                        </select>
                        <ChevronDown size={16} aria-hidden="true" />
                      </span>
                    </label>
                    <label className="form-field">
                      Your name
                      <input name="name" autoComplete="name" placeholder="Full name" maxLength={100} required />
                    </label>
                    <label className="form-field">
                      Phone number
                      <input type="tel" name="phone" autoComplete="tel" placeholder="e.g. 082 123 4567" minLength={7} maxLength={26} required />
                    </label>
                    <label className="form-field form-field--wide">
                      <span>Anything we should know? <span className="field-optional">(optional)</span></span>
                      <textarea name="notes" placeholder="Add a note" rows={2} maxLength={500} />
                    </label>
                  </div>
                  {state.kind === "error" && <p className="form-error" role="alert">{state.message}</p>}
                  <button className="button button--primary booking-submit" type="submit" disabled={state.kind === "saving"}>
                    {state.kind === "saving" ? "Saving your request…" : "Save my request"}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </button>
                </form>
                <p className="booking-call">Prefer to call? <a href={salon.phoneHref}>{salon.phone}</a></p>
              </>
            )}
          </div>
        )}
      </dialog>
    </BookingContext.Provider>
  );
}
