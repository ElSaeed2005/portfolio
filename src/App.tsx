import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initToolkit } from './toolkit3d';

import portrait from './photos/portrait-neon.webp';
import remindOpening from './photos/remind-opening.jpg';
import formaD from './photos/app-forma.jpg';
import formaM from './photos/app-forma-m.jpg';
import pulseD from './photos/app-pulse.jpg';
import pulseM from './photos/app-pulse-m.jpg';
import calmaD from './photos/app-calma.jpg';
import calmaM from './photos/app-calma-m.jpg';
import reelTitle from './photos/reel-title.jpg';

gsap.registerPlugin(ScrollTrigger);

const NAV = ['home', 'about', 'remind', 'reel', 'forma', 'pulse', 'calma', 'toolkit', 'contact'];
const NAV_LABEL = { home: 'Home', about: 'About', remind: 'ReMind', reel: 'Reel', forma: 'Forma', pulse: 'Pulse', calma: 'Calma', toolkit: 'Toolkit', contact: 'Contact' };
const SKILLS = ['Motion graphics', 'Scriptwriting', 'Kinetic type', 'Logo reveals', 'Arabic type', 'Photoshop', 'Illustrator', 'React'];
const MARQUEE = ['Motion design', 'React', 'Cairo', 'Portfolio 2026', 'Kinetic type', 'Arabic type'];
const video = (f) => `${import.meta.env.BASE_URL}videos/${f}`;

const projects = [
  {
    id: 'remind', no: '01', kind: 'Motion short', name: 'REMIND', sub: 'قصة دقيقة واحدة',
    tagline: 'A 60-second 2D motion short about losing half an hour to the scroll.',
    media: { type: 'video', src: video('remind.mp4'), poster: remindOpening, caption: 'The film · 60 s' },
    blocks: [
      ['The brief', 'A 60-second 2D motion short about how a quick look at short videos can take half an hour from a creative task.'],
      ['The story', 'Younes, a design student, is one line away from finishing a poster. His phone lights up, the swipes build into a spiral staircase, and half an hour is gone. A reminder app helps him put the phone down and finish the line.'],
      ['My part', 'Motion graphics and scriptwriting, on a team project with three other students.'],
    ],
    spec: [['Project', 'ReMind'], ['Format', '2D motion short'], ['Duration', '60 seconds'], ['Role', 'Motion graphics, scriptwriting']],
  },
  {
    id: 'reel', no: '02', kind: 'Showreel', name: 'BRAND IN MOTION', sub: 'براندك، بيتحرك',
    tagline: 'An Arabic showreel: people decide in seconds whether to stop at an ad.',
    media: { type: 'video', src: video('reel.mp4'), poster: reelTitle, caption: 'The reel · 34 s' },
    blocks: [
      ['The idea', 'An Arabic showreel that opens on one point: people decide in seconds whether to stop at an ad.'],
      ['The showcase', 'A logo reveal, a product ad and kinetic type set to the beat, each shown as a short scene.'],
      ['The close', 'Every move has a reason. The reel ends on a call to put a brand in motion.'],
    ],
    spec: [['Project', 'Showreel'], ['Format', '16:9, 34 seconds'], ['Language', 'Arabic'], ['Scenes', 'Logo, product ad, kinetic type']],
  },
  {
    id: 'forma', no: '03', kind: 'Frontend', name: 'FORMA', sub: 'Modern objects for home',
    tagline: 'A small storefront for handmade objects.',
    media: { type: 'img', src: formaD, alt: 'FORMA home page', caption: 'Home page' },
    app: { m: formaM, mAlt: 'FORMA on a phone' },
    blocks: [
      ['The brief', 'A storefront for a home goods brand, built to practise product browsing, cart state and checkout flow.'],
      ['What it does', 'Product grid with filters, a cart that keeps its count, and a mock checkout. Motion is done with Framer Motion.'],
      ['Notes', 'Sample products and a mock checkout. No payments are taken.'],
    ],
    spec: [['Project', 'FORMA'], ['Type', 'React storefront'], ['Motion', 'Framer Motion'], ['Data', 'Sample products']],
    links: [
      { label: 'Live demo ↗', href: 'https://elsaeed2005.github.io/forma/' },
      { label: 'Source on GitHub ↗', href: 'https://github.com/ElSaeed2005/forma', alt: true },
    ],
  },
  {
    id: 'pulse', no: '04', kind: 'Frontend', name: 'PULSE', sub: 'Analytics dashboard',
    tagline: 'A dashboard where the charts are hand-built SVG.',
    media: { type: 'img', src: pulseD, alt: 'PULSE dashboard overview', caption: 'Overview' },
    app: { m: pulseM, mAlt: 'PULSE on a phone' },
    blocks: [
      ['The brief', 'An analytics dashboard, built to practise data display without a charting library.'],
      ['What it does', 'Revenue chart, traffic sources, weekly users and activity, with 7, 30 and 90 day ranges and a dark and light theme.'],
      ['Notes', 'Sample data. Every chart is drawn in SVG by hand.'],
    ],
    spec: [['Project', 'PULSE'], ['Type', 'React dashboard'], ['Charts', 'Hand-built SVG'], ['Data', 'Sample data']],
    links: [
      { label: 'Live demo ↗', href: 'https://elsaeed2005.github.io/pulse/' },
      { label: 'Source on GitHub ↗', href: 'https://github.com/ElSaeed2005/pulse', alt: true },
    ],
  },
  {
    id: 'calma', no: '05', kind: 'Frontend', name: 'CALMA', sub: 'Clinic booking',
    tagline: 'Care that fits your calendar.',
    media: { type: 'img', src: calmaD, alt: 'Calma booking page', caption: 'Booking page' },
    app: { m: calmaM, mAlt: 'Calma on a phone' },
    blocks: [
      ['The brief', 'An appointment booking app for a clinic in Cairo, built to practise multi-step forms.'],
      ['What it does', 'A four step flow: service, date and time, details, done. A separate page lists the appointments.'],
      ['Notes', 'Sample clinic and sample slots. Nothing is sent anywhere.'],
    ],
    spec: [['Project', 'Calma'], ['Type', 'React booking app'], ['Flow', 'Four steps'], ['Data', 'Sample slots']],
    links: [
      { label: 'Live demo ↗', href: 'https://elsaeed2005.github.io/calma/' },
      { label: 'Source on GitHub ↗', href: 'https://github.com/ElSaeed2005/calma', alt: true },
    ],
  },
];

function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { document.documentElement.classList.add('reduced'); return; }
    const lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
    return () => { gsap.ticker.remove(raf); lenis.destroy(); window.__lenis = null; };
  }, []);
}

function scrollToId(id) {
  const idx = NAV.indexOf(id);
  if (idx < 0) return;
  const desktop = window.matchMedia('(min-width: 901px)').matches;
  if (desktop) {
    const track = document.querySelector('.track');
    const max = track.scrollWidth - window.innerWidth;
    const target = (max / (NAV.length - 1)) * idx;
    if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.4 });
    else window.scrollTo({ top: target, behavior: 'smooth' });
  } else {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -56, duration: 1.2 });
    else el.scrollIntoView({ behavior: 'smooth' });
  }
}

function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const go = (id) => (e) => { e.preventDefault(); setOpen(false); scrollToId(id); };
  return <div className={'pf-nav' + (open ? ' is-open' : '')}>
    <span className="pf-cur">M.&nbsp;EL&nbsp;SAEED</span>
    <nav className="pf-pills" aria-label="Sections">
      {NAV.map((id) => <a key={id} href={`#${id}`} onClick={go(id)} className={id === active ? 'is-on' : ''} aria-current={id === active ? 'true' : undefined}>{NAV_LABEL[id]}</a>)}
    </nav>
    <button type="button" className="pf-menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'CLOSE' : 'MENU'}</button>
    <span className="pf-count">{String(NAV.indexOf(active) + 1).padStart(2, '0')}</span>
  </div>;
}

function Head({ left, right }) {
  return <div className="pf-head" data-reveal><span>{left}</span><span>{right}</span></div>;
}

function Strip({ items }) {
  return <>
    <div className="pf-ruler" data-reveal />
    <div className="pf-cols">{items.map(([k, v], i) => <div key={k} className="pf-col" data-reveal><small>{String(i + 1).padStart(2, '0')}</small><em>{k}</em><b>{v}</b></div>)}</div>
  </>;
}

function Words({ text, className }) {
  return <div className={className} data-reveal>{text.split(' ').map((w, i) => <span key={i} className="pf-w">{w}{i < text.split(' ').length - 1 ? ' ' : ''}</span>)}</div>;
}

function Media({ m }) {
  const ref = useRef(null);
  useEffect(() => {
    if (m.type !== 'video' || !ref.current) return;
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [m.type]);
  return <figure className="pf-media" data-reveal>
    {m.type === 'video'
      ? <video ref={ref} src={m.src} poster={m.poster} autoPlay muted loop playsInline preload="metadata" />
      : <img src={m.src} alt={m.alt} loading="lazy" />}
    <figcaption>{m.caption}</figcaption>
  </figure>;
}

function Cover() {
  const root = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.pf-giant .pf-ch', { yPercent: 112, duration: 1.1, stagger: 0.045 }, 0.1)
        .from('.pf-portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'power3.inOut' }, 0.35)
        .from('.pf-who > *', { y: 26, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.9);
      const words = gsap.utils.toArray('.pf-role span');
      const cycle = gsap.timeline({ repeat: -1, delay: 1.6 });
      words.forEach((el, i) => {
        const next = words[(i + 1) % words.length];
        cycle.to(el, { opacity: 0, duration: 0.6, ease: 'power2.inOut' }, '+=2.4')
          .to(next, { opacity: 1, duration: 0.6, ease: 'power2.inOut' }, '<');
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return <section id="home" className="pf-sec pf-cover" data-nav="home" ref={root}>
    <div className="pf-giant" aria-label="Portfolio">{'PORTFOLIO'.split('').map((c, i) => <span key={i} className="pf-ch" aria-hidden="true">{c}</span>)}</div>
    <figure className="pf-portrait">
      <img src={portrait} alt="Portrait of Mohamed El Saeed" />
      <figcaption><span>+ MOHAMED EL SAEED</span><span>CAIRO</span></figcaption>
    </figure>
    <div className="pf-kinetic" aria-hidden="true">
      <div className="pf-k-row"><span>MOTION GRAPHICS ✦ KINETIC TYPE ✦ LOGO REVEALS ✦ ARABIC TYPE ✦ REACT ✦ STORY FIRST ✦&nbsp;</span><span>MOTION GRAPHICS ✦ KINETIC TYPE ✦ LOGO REVEALS ✦ ARABIC TYPE ✦ REACT ✦ STORY FIRST ✦&nbsp;</span></div>
      <div className="pf-k-row alt"><span>براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦ براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦&nbsp;</span><span>براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦ براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦&nbsp;</span></div>
    </div>
    <div className="pf-who">
      <h1>MOHAMED EL SAEED</h1>
      <p className="pf-role" aria-label="Motion designer and frontend developer"><span>MOTION DESIGNER</span><span>FRONTEND DEVELOPER</span></p>
    </div>
    <div className="pf-who-r"><p>SELECTED WORK · 2026</p></div>
  </section>;
}

function About() {
  return <section id="about" className="pf-sec pf-about" data-nav="about">
    <Head left="(02) — ABOUT" right="WHO I AM" />
    <Words className="pf-title" text="Mohamed El Saeed" />
    <p className="pf-lede" data-reveal>I design <b>motion</b> for stories, brands and social, and I build <b>interfaces</b> in React. This portfolio shows both: two motion pieces and three small web apps.</p>
    <div className="pf-focus">
      <div data-reveal><h3>Motion</h3><p>2D motion graphics, kinetic type, logo reveals and scriptwriting for shorts and social ads, in Arabic and English.</p></div>
      <div data-reveal><h3>Frontend</h3><p>Small, complete web apps in React with Vite. Interfaces, state, hand-built charts and multi-step flows.</p></div>
    </div>
    <Strip items={[['Designer', 'Mohamed El Saeed'], ['Based in', 'Cairo, Egypt'], ['Discipline', 'Motion and frontend'], ['Portfolio', '2026']]} />
  </section>;
}

function Case({ p }) {
  return <section id={p.id} className="pf-sec pf-case" data-nav={p.id}>
    <Head left={`(${String(Number(p.no) + 2).padStart(2, '0')}) — PROJECT ${p.no}`} right="CASE STUDY" />
    <p className="pf-kind" data-reveal>{p.kind}</p>
    <Words className="pf-title" text={p.name} />
    {p.sub && <p className={'pf-sub' + (/[؀-ۿ]/.test(p.sub) ? ' pf-ar' : '')} data-reveal>{p.sub}</p>}
    <div className="pf-case-grid">
      <div>
        <Media m={p.media} />
        {p.app && <div className="pf-apps" style={{ marginTop: 16 }}>
          <figure className="pf-shot" data-reveal><img src={p.app.m} alt={p.app.mAlt} loading="lazy" /><figcaption>Mobile</figcaption></figure>
        </div>}
      </div>
      <div>
        <p className={'pf-tagline' + (/[؀-ۿ]/.test(p.tagline) ? ' pf-ar' : '')} data-reveal>{p.tagline}</p>
        {p.blocks.map(([h, t]) => <div className="pf-block" key={h} data-reveal><h3>{h}</h3><p>{t}</p></div>)}
        {p.links && <div className="pf-links" data-reveal>{p.links.map(l => <a key={l.href} className={l.alt ? 'alt' : ''} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</div>}
      </div>
    </div>
    <Strip items={p.spec} />
  </section>;
}

function Toolkit() {
  const box = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!box.current) return;
    let cleanup;
    try { cleanup = initToolkit(box.current, SKILLS, { reduced }); }
    catch (e) { box.current.classList.add('is-static'); }
    return () => cleanup && cleanup();
  }, []);
  return <section id="toolkit" className="pf-sec" data-nav="toolkit">
    <Head left="(08) — TOOLKIT" right="PLAY WITH IT" />
    <Words className="pf-title pf-tool-title" text="MY TOOLKIT" />
    <div className="pf-tool-box" data-reveal><canvas ref={box} aria-label="Floating spheres labelled with my skills" /></div>
    <p className="pf-tool-hint" data-reveal>Move your cursor through the spheres · they drift back</p>
  </section>;
}

function Contact() {
  return <section id="contact" className="pf-sec pf-contact-sec" data-nav="contact">
    <Head left="(09) — THANK YOU" right="CLOSING" />
    <h2 className="pf-thanks" data-reveal>Thank you</h2>
    <p className="pf-thanks-name" data-reveal>MOHAMED EL SAEED</p>
    <p className="pf-thanks-ar pf-ar" data-reveal>محمد السعيد</p>
    <p className="pf-thanks-role" data-reveal>MOTION DESIGNER AND FRONTEND DEVELOPER / CAIRO</p>
    <div className="pf-contact">
      <a href="https://wa.me/201023280764" target="_blank" rel="noreferrer" data-reveal><small>WhatsApp</small>+20 102 328 0764 ↗</a>
      <a href="https://www.linkedin.com/in/mohamed-esmial-728104363/" target="_blank" rel="noreferrer" data-reveal><small>LinkedIn</small>mohamed-esmial ↗</a>
      <a href="https://github.com/ElSaeed2005" target="_blank" rel="noreferrer" data-reveal><small>GitHub</small>ElSaeed2005 ↗</a>
    </div>
    <Strip items={[['Designer', 'Mohamed El Saeed'], ['Based in', 'Cairo, Egypt'], ['Discipline', 'Motion and frontend'], ['Portfolio', '2026']]} />
  </section>;
}

function Marquee() {
  const inRef = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !inRef.current) return;
    const tween = gsap.to(inRef.current, { xPercent: -50, ease: 'none', duration: 22, repeat: -1 });
    return () => tween.kill();
  }, []);
  const row = [...MARQUEE, ...MARQUEE];
  return <div className="pf-marquee" aria-hidden="true">
    <div className="pf-marquee-in" ref={inRef}>
      {[0, 1].map(half => <React.Fragment key={half}>{row.map((t, i) => <span key={i}>{t} ✦</span>)}</React.Fragment>)}
    </div>
  </div>;
}

export function App() {
  const [active, setActive] = useState('home');
  useLenis();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const track = document.querySelector('.track');
      const panels = gsap.utils.toArray('.pf-sec');
      const horiz = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: '.hz',
          start: 'top top',
          end: () => '+=' + (track.scrollWidth - window.innerWidth),
          pin: true,
          scrub: 1,
          snap: reduced ? false : { snapTo: 1 / (panels.length - 1), duration: { min: 0.15, max: 0.5 }, ease: 'power2.out' },
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // section spy through the container animation
      panels.forEach((panel) => {
        ScrollTrigger.create({
          trigger: panel,
          containerAnimation: horiz,
          start: 'left center',
          end: 'right center',
          onToggle: (st) => { if (st.isActive) setActive(panel.dataset.nav); },
        });
      });
      if (!reduced) {
        panels.forEach((panel) => {
          if (panel.classList.contains('pf-cover')) return;
          const els = panel.querySelectorAll('[data-reveal]');
          gsap.from(els, {
            y: 44, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out',
            scrollTrigger: { trigger: panel, containerAnimation: horiz, start: 'left 72%', toggleActions: 'play none none reverse' },
          });
        });
      }
      // cursor glow
      if (window.matchMedia('(pointer: fine)').matches) {
        const cur = document.querySelector('.pf-cursor');
        cur.style.display = 'block';
        const qx = gsap.quickTo(cur, 'x', { duration: 0.5, ease: 'power3' });
        const qy = gsap.quickTo(cur, 'y', { duration: 0.5, ease: 'power3' });
        const move = (e) => { qx(e.clientX); qy(e.clientY); };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
      }
    });
    mm.add('(max-width: 900px)', () => {
      NAV.forEach((id) => {
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (st) => { if (st.isActive) setActive(id); },
        });
      });
      if (!reduced) {
        gsap.utils.toArray('.pf-sec:not(.pf-cover) [data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 36, opacity: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });
      }
    });
    return () => mm.revert();
  }, []);
  return <>
    <div className="pf-bg" />
    <div className="pf-cursor" aria-hidden="true" />
    <Nav active={active} />
    <main className="hz">
      <div className="track">
        <Cover />
        <About />
        {projects.map(p => <Case key={p.id} p={p} />)}
        <Toolkit />
        <Contact />
      </div>
    </main>
    <Marquee />
  </>;
}
