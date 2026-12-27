import type { Metadata } from "next";
import styles from "./programme.module.css";

export const metadata: Metadata = {
  title: "Symposium Programme · New Impossibilities | FUTURE CIVILIZATION",
  description: "8 January 2027 · 12:30–16:30 GMT · Imperial College London. New Impossibilities: Human–AI Co-Creation in Filmmaking and Beyond.",
};

type Session = { time: string; title: string; speaker?: string; detail?: string };
const chapters: { number: string; title: string; sessions: Session[] }[] = [
  { number: "01", title: "Opening", sessions: [
    { time: "12:30–13:00", title: "Registration" },
    { time: "13:00–13:05", title: "Welcome & Opening Address", speaker: "Prof. Sebastian Deterding", detail: "Chair in Design Engineering, Imperial College London" },
    { time: "13:05–13:10", title: "Symposium Vision", speaker: "Yuying Tang", detail: "Symposium Chair, Founder, FUTURE CIVILIZATION" },
    { time: "13:10–13:15", title: "Community Spotlight", speaker: "Shaoyue Wen", detail: "Shall We Tech" },
  ] },
  { number: "02", title: "Chapter I · Creating Film", sessions: [
    { time: "13:15–13:30", title: "Exploring AI-Powered Interactive Cinema", speaker: "Martin Percy", detail: "BAFTA, Emmy & Webby Award-winning Director" },
    { time: "13:30–13:45", title: "Growing with AI: Understanding Creative Practices and Supporting Creators’ Development", speaker: "Yuying Tang", detail: "AI Media Artist & Researcher, HKUST, Imperial College London & UAL CCI" },
    { time: "13:45–14:05", title: "AI Film Screening: AI FILMMATES · JUPITER 2050", speaker: "FUTURE CIVILIZATION", detail: "Flagship Project" },
  ] },
  { number: "03", title: "Chapter II · Experiencing Film", sessions: [
    { time: "14:05–14:20", title: "Film Perception and Cognition in the Age of AI", speaker: "Prof. Tim Smith", detail: "Chair of Behaviour in Design Engineering & Director of Nerve Lab, Imperial College London" },
    { time: "14:20–15:00", title: "Coffee & Networking" },
  ] },
  { number: "04", title: "Chapter III · Shaping the Future of Film", sessions: [
    { time: "15:00–15:15", title: "Rethinking Film Education and Creative Practice in the Age of AI", speaker: "Dr Szilvia Ruszev", detail: "Award-winning Film Editor & Lecturer in Fiction Film Production, UCL" },
    { time: "15:15–15:30", title: "Human–AI Co-Creation at Scale: Transforming Creative Production", speaker: "Anna Lidster", detail: "AI Production Lead, WPP Production" },
    { time: "15:30–15:45", title: "Reimagining Human–AI Co-Creation in Filmmaking and Audiovisual Production", speaker: "Prof. Mick Grierson", detail: "Professor of Computer Science, Co-Founder & Research Leader, UAL Creative Computing Institute" },
  ] },
];
const panellists = [
  ["Prof. Adam Ganz", "Professor of Screenwriting, Royal Holloway, University of London & Co-Investigator, CoSTAR National Lab"],
  ["Maureen Kerr", "Founder of Kerr Partners, Media Strategy Adviser & Forbes Contributor"],
  ["Benjamin Field", "CEO & Co-Founder, Deep Fusion Films · Award-winning Producer & AI Policy Specialist"],
  ["Xavier Lou", "Lead of AI Creatives, GBR Region, Alibaba Cloud Intelligence Group"],
  ["Yuying Tang", "Symposium Chair & Founder, FUTURE CIVILIZATION"],
];

function SessionRow({ session }: { session: Session }) {
  return <li className={styles.row}>
    <span className={styles.time}>{session.time}</span>
    <h3 className={styles.sessionTitle}>{session.title}</h3>
    <div className={styles.speaker}>{session.speaker && <><strong>{session.speaker}</strong><p>{session.detail}</p></>}</div>
  </li>;
}

export default function ProgrammePage() {
  return <main className={styles.page}>
    <nav className={styles.nav} aria-label="Programme navigation"><a href="/">FUTURE CIVILIZATION</a><a href="/#brief">Back to home <span aria-hidden="true">↗</span></a></nav>
    <div className={styles.content}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>London Symposium · 2027</p>
        <p className={styles.kicker}>Symposium Programme</p>
        <h1>New Impossibilities:<span>Human–AI Co-Creation in Filmmaking and Beyond</span></h1>
        <div className={styles.eventInfo}><p><strong>8 January 2027</strong><span>12:30–16:30 GMT</span></p><p>Dyson Library, Dyson School of Design Engineering<span>Imperial College London</span></p></div>
        <a className={styles.eventLink} href="https://www.imperial.ac.uk/events/217837/new-impossibilities-human-ai-co-creation-in-filmmaking-and-beyond/" target="_blank" rel="noopener noreferrer">View event at Imperial College London <span aria-hidden="true">↗</span></a>
      </header>
      <div className={styles.columnLabels} aria-hidden="true"><span>Time · GMT</span><span>Programme</span><span>Speaker</span></div>
      {chapters.map(chapter => <section className={styles.chapter} key={chapter.number} aria-labelledby={`chapter-${chapter.number}`}>
        <h2 id={`chapter-${chapter.number}`}><span>{chapter.number}</span>{chapter.title}</h2>
        <ol>{chapter.sessions.map(session => <SessionRow session={session} key={session.time} />)}</ol>
      </section>)}
      <section className={styles.panel} aria-labelledby="panel-title">
        <div className={styles.panelMeta}><p className={styles.eyebrow}>05 · Panel Discussion</p><p className={styles.time}>15:45–16:25</p></div>
        <h2 id="panel-title">Who Calls the Shots?<span>Creative Freedom and Power in AI Filmmaking</span></h2>
        <ul>{panellists.map(([name, detail]) => <li key={name}><h3>{name}{name === "Yuying Tang" && <span className={styles.moderator}>Moderator</span>}</h3><p>{detail}</p></li>)}</ul>
      </section>
      <section className={styles.chapter} aria-labelledby="closing-title"><h2 id="closing-title"><span>06</span>Closing</h2><ol><SessionRow session={{time:"16:25–16:30",title:"Closing Remarks"}} /><SessionRow session={{time:"16:30 onwards",title:"Informal Networking & Social"}} /></ol></section>
      <footer className={styles.footer}><p>Session Hosts: <strong>Kexin Zhang & Shaoyue Wen</strong></p><p>All keynotes include audience Q&A.</p><a href="/">FUTURE CIVILIZATION</a></footer>
    </div>
  </main>;
}
