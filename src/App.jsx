import { useEffect, useState } from "react";
import invite from "./invite.js";
import { dayNumber, mapLink, monthYear, shortDate, timeRange, weekday } from "./format.js";
import { Names, Reveal, Rule, Section, WeddingDate } from "./ui.jsx";
import Countdown from "./Countdown.jsx";
import Music from "./Music.jsx";
import Petals from "./Petals.jsx";

const { groom, bride, wedding, venue } = invite;

function Cover({ open, onOpen }) {
  return (
    <div id="cover" inert={open}>
      <div className="toran" />
      <div className="inner">
        <div className="kalash" />
        <p className="caps">A wedding invitation</p>
        <h1><Names /></h1>
        <Rule />
        <p className="caps"><WeddingDate /></p><br />
        <button className="btn" onClick={onOpen}>Open invitation</button>
      </div>
    </div>
  );
}

function Mandap() {
  return (
    <section id="hero">
      <div className="pillar l" /><div className="pillar r" />
      <div className="heap l" /><div className="heap r" />
      <div className="wrap">
        <div className="fire" />
        <p className="caps">{invite.welcome}</p><br />
        <h1><Names /></h1>
        <Rule />
        <p className="caps"><WeddingDate /></p>
      </div>
    </section>
  );
}

const Photo = ({ src, alt, children }) =>
  src ? <img src={src} alt={alt} loading="lazy" /> : <div className="ph">{children}</div>;

const Portrait = ({ name, src }) => (
  <Reveal>
    <div className="arch"><Photo src={src} alt={name}>{name.replace(/[^\p{L}]/gu, "")[0]}</Photo></div>
    <h3>{name}</h3>
  </Reveal>
);

const EventCard = ({ event: e }) => (
  <Reveal as="article" className="card">
    <svg viewBox="0 0 104 54" fill="none" stroke="#d9781c" strokeWidth="1.5" aria-hidden="true">
      <path d="M8 54V12H96V54M2 12H102L52 2ZM8 12q11 16 22 0 11 16 22 0 11 16 22 0 11 16 22 0M30 12v14M52 12v18M74 12v14" />
    </svg>
    <h3>{e.name}</h3>
    <p className="caps">{weekday(e.at)} · {shortDate(e.at)}<br />{timeRange(e.at, e.until)}</p>
    <p>{e.place ?? venue.name}</p><p className="soft">{e.address ?? venue.address}</p>
    {e.note && <p className="soft"><em>{e.note}</em></p>}
    <a href={mapLink(`${e.place ?? venue.name}, ${e.address ?? venue.address}`)} target="_blank" rel="noopener" aria-label={`Directions to ${e.name}`}>Directions</a>
  </Reveal>
);

export default function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.title = `${groom} & ${bride} | Wedding Invitation`; }, []);
  // style.css locks scrolling and plays the opening from this class on <body>
  useEffect(() => { document.body.classList.toggle("closed", !open); }, [open]);

  return <>
    <Petals />
    {invite.music && <Music src={invite.music} start={open} />}
    <Cover open={open} onOpen={() => setOpen(true)} />
    <main inert={!open}>
      <Mandap />

      <Section look="paper framed" label="Mark your calendar" title="Save the Date">
        <p className="caps">{weekday(wedding)}</p>
        <Reveal as="p" className="day">{dayNumber(wedding)}</Reveal>
        <p className="caps">{monthYear(wedding)}</p>
        <p className="soft">{timeRange(wedding, invite.weddingEnd)}</p>
      </Section>

      <Countdown to={wedding} />

      {invite.story.length > 0 && <Section look="paper framed" label="How we got here" title="Our Story">
        <div className="pair">
          <Portrait name={groom} src={invite.groomPhoto} />
          <Portrait name={bride} src={invite.bridePhoto} />
        </div>
        <ol className="line">
          {invite.story.map(s =>
            <Reveal as="li" key={s.title}><p className="caps">{s.year}</p><h3>{s.title}</h3><p>{s.text}</p></Reveal>)}
        </ol>
      </Section>}

      <Section look="sand" label="Join the festivities" title="Wedding Events">
        <div className="cards">{invite.events.map(e => <EventCard key={e.name} event={e} />)}</div>
      </Section>

      {invite.photos.length > 0 && <Section look="paper" label="Our memories" title="Forever Begins Here">
        <div className="grid">
          {invite.photos.map((src, i) =>
            <Reveal className="tile" key={i}><Photo src={src} alt={`Photo ${i + 1} of the couple`}><i /></Photo></Reveal>)}
        </div>
      </Section>}

      <Section look="paper framed" label="Our families" title="With Their Blessings">
        <div className="fam">
          {invite.families.map(f =>
            <Reveal key={f.side}><p className="caps">{f.side}</p>{f.people.map(p => <h3 key={p}>{p}</h3>)}</Reveal>)}
        </div>
      </Section>

      <Section look="dark framed" label="The venue" title="Find Your Way">
        <h3>{venue.name}</h3><p>{venue.address}</p><br />
        <p className="caps"><WeddingDate /></p><br />
        <a className="btn" href={mapLink(`${venue.name}, ${venue.address}`)} target="_blank" rel="noopener">Open in Maps</a>
      </Section>

      <section className="sand"><div className="wrap">
        <div className="kalash" /><p>Your presence and blessings will make our day complete.</p><br />
        <h2><Names /></h2>
      </div></section>
    </main>
  </>;
}
