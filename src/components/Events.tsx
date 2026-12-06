import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { events } from '../data/site';
import './events.css';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

export function Events() {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openEvent = events.find((event) => event.id === openId) ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openEvent && !dialog.open) {
      dialog.showModal();
    } else if (!openEvent && dialog.open) {
      dialog.close();
    }
  }, [openEvent]);

  return (
    <section className="events section section--ink" id="events" aria-labelledby="events-title">
      <div className="frame events__inner">
        <header className="events__head">
          <div>
            <p className="caption reveal">Meanwhile, across campus…</p>
            <h2 className="events__title reveal" id="events-title">
              Choose your universe.
            </h2>
          </div>
          <p className="events__intro reveal">
            Eight arenas, one festival. Every panel opens. Tap a category to see what it holds —
            then go find your people.
          </p>
        </header>

        <div className="event-grid">
          {events.map((event, index) => (
            <article
              key={event.id}
              className={`event ${event.span} event--t-${event.tone} reveal`}
              style={delay(40 + (index % 4) * 55)}
            >
              {event.photo ? (
                <img
                  className="event__photo"
                  src={event.photo}
                  alt=""
                  width="880"
                  height="1184"
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
              <span className="event__dots" aria-hidden="true" />

              <div className="event__content">
                <p className="event__blurb">{event.blurb}</p>
                <h3 className="event__name">
                  <button
                    type="button"
                    className="event__trigger"
                    aria-haspopup="dialog"
                    onClick={() => setOpenId(event.id)}
                  >
                    {event.title}
                    <span className="event__open" aria-hidden="true">
                      +
                    </span>
                    <span className="visually-hidden"> — open details</span>
                  </button>
                </h3>
                <p className="event__formats">{event.formats}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="events__note">
          Formats shown illustrate the event families Techofes is known for. The current
          edition&rsquo;s schedule is the final word.
        </p>
      </div>

      <dialog
        className="event-dialog"
        ref={dialogRef}
        aria-labelledby="event-dialog-title"
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpenId(null);
        }}
      >
        {openEvent ? (
          <div className="event-dialog__inner">
            <button
              type="button"
              className="event-dialog__close"
              onClick={() => setOpenId(null)}
              autoFocus
            >
              Close <span aria-hidden="true">×</span>
            </button>
            <p className="event-dialog__kicker">Panel {events.indexOf(openEvent) + 1} of {events.length}</p>
            <h3 id="event-dialog-title">{openEvent.title}</h3>
            <p className="event-dialog__blurb">{openEvent.blurb}</p>
            <p className="event-dialog__formats">{openEvent.formats}</p>
            <p className="event-dialog__note">
              This is a concept homepage. Check the official Techofes schedule for the current
              edition&rsquo;s events, rules and registration.
            </p>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
