import React, { useEffect, useRef, useState } from 'react';

import portrait from './photos/portrait.jpg';
import remindOpening from './photos/remind-opening.jpg';
import remindCrescent from './photos/remind-crescent.jpg';
import remindCat from './photos/remind-cat.jpg';
import remindStairs from './photos/remind-stairs.jpg';
import remindApp from './photos/remind-app.jpg';
import remindLogo from './photos/remind-logo.jpg';
import reelHook from './photos/reel-hook.jpg';
import reelTitle from './photos/reel-title.jpg';
import reelLogo from './photos/reel-logo.jpg';
import reelCube from './photos/reel-cube.jpg';
import reelType from './photos/reel-type.jpg';
import formaD from './photos/app-forma.jpg';
import formaM from './photos/app-forma-m.jpg';
import pulseD from './photos/app-pulse.jpg';
import pulseM from './photos/app-pulse-m.jpg';
import calmaD from './photos/app-calma.jpg';
import calmaM from './photos/app-calma-m.jpg';

type Shot = { src: string; alt: string; no: string; label: string; tag: string };
type Spec = [string, string];
type Project = {
    id: string; nav: string; no: string; kind: string; name: string; sub?: string;
    tagline: string; taglineAr?: string; accent: string; logo: string; logoAlt: string; logoLabel: string;
    blocks: [string, string][]; spec: Spec[]; shots: Shot[]; links?: { label: string; href: string }[];
    app?: { d: string; m: string; dAlt: string; mAlt: string };
};

const NAV = ['home', 'about', 'remind', 'reel', 'forma', 'pulse', 'calma', 'toolkit', 'contact'];
const NAV_LABEL: Record<string, string> = { home: 'Home', about: 'About', remind: 'ReMind', reel: 'Reel', forma: 'Forma', pulse: 'Pulse', calma: 'Calma', toolkit: 'Toolkit', contact: 'Contact' };

const projects: Project[] = [
    {
        id: 'remind', nav: 'remind', no: '01', kind: 'Motion short', name: 'ReMind', sub: 'آخر خط',
        tagline: 'Go back to what is in your hands.', taglineAr: 'ارجع للي في إيدك.',
        accent: '#5b2fa3', logo: remindLogo, logoAlt: 'ReMind logo', logoLabel: 'Logotype',
        blocks: [
            ['The brief', 'A 60-second 2D motion short about how a quick look at short videos can take half an hour from a creative task.'],
            ['The story', 'Younes, a design student, is one line away from finishing a poster. His phone lights up, the swipes build into a spiral staircase, and half an hour is gone. A reminder app helps him put the phone down and finish the line.'],
            ['My part', 'Motion graphics and scriptwriting, on a team project with three other students.'],
        ],
        spec: [['Project', 'ReMind'], ['Format', '2D motion short'], ['Duration', '60 seconds'], ['Role', 'Motion graphics, scriptwriting']],
        shots: [
            { src: remindOpening, alt: 'Younes drawing a poster in his studio', no: '01', label: 'Opening', tag: 'Studio' },
            { src: remindCrescent, alt: 'Close-up of a pen finishing a crescent line', no: '02', label: 'The line', tag: 'Close-up' },
            { src: remindCat, alt: 'Younes sees his phone light up', no: '03', label: 'Interruption', tag: 'Phone' },
            { src: remindStairs, alt: 'Video cards form a spiral staircase', no: '04', label: 'The scroll', tag: 'Staircase' },
            { src: remindApp, alt: 'The ReMind app on a phone', no: '05', label: 'The app', tag: 'Interface' },
        ],
        links: [],
    },
    {
        id: 'reel', nav: 'reel', no: '02', kind: 'Showreel', name: 'Brand in motion', sub: 'براندك، بيتحرك',
        tagline: 'براندك، بيتحرك.', taglineAr: undefined,
        accent: '#9a3412', logo: reelTitle, logoAlt: 'Title frame from the showreel', logoLabel: 'Title frame',
        blocks: [
            ['The idea', 'An Arabic showreel that opens on one point: people decide in seconds whether to stop at an ad.'],
            ['The showcase', 'A logo reveal, a product ad and kinetic type set to the beat, each shown as a short scene.'],
            ['The close', 'Every move has a reason. The reel ends on a call to put a brand in motion.'],
        ],
        spec: [['Project', 'Showreel'], ['Format', '16:9, 34 seconds'], ['Language', 'Arabic'], ['Scenes', 'Logo, product ad, kinetic type']],
        shots: [
            { src: reelHook, alt: 'Opening frame of the showreel', no: '01', label: 'Hook', tag: 'Opening' },
            { src: reelLogo, alt: 'Logo reveal scene', no: '02', label: 'Logo reveal', tag: 'Scene' },
            { src: reelCube, alt: 'Product ad scene with a glowing cube', no: '03', label: 'Product ad', tag: 'Scene' },
            { src: reelType, alt: 'Kinetic type scene', no: '04', label: 'Kinetic type', tag: 'Scene' },
            { src: reelTitle, alt: 'Name title frame', no: '05', label: 'Title', tag: 'Intro' },
        ],
    },
    {
        id: 'forma', nav: 'forma', no: '03', kind: 'Frontend', name: 'FORMA', sub: 'Modern objects for home',
        tagline: 'A small storefront for handmade objects.',
        accent: '#8a4b2a', logo: formaD, logoAlt: 'FORMA home page', logoLabel: 'Home page',
        blocks: [
            ['The brief', 'A storefront for a home goods brand, built to practise product browsing, cart state and checkout flow.'],
            ['What it does', 'Product grid with filters, a cart that keeps its count, and a mock checkout. Motion is done with Framer Motion.'],
            ['Notes', 'Sample products and a mock checkout. No payments are taken.'],
        ],
        spec: [['Project', 'FORMA'], ['Type', 'React storefront'], ['Motion', 'Framer Motion'], ['Data', 'Sample products']],
        shots: [], app: { d: formaD, m: formaM, dAlt: 'FORMA on desktop', mAlt: 'FORMA on a phone' },
        links: [{ label: 'Live demo', href: 'https://elsaeed2005.github.io/forma/' }, { label: 'Source on GitHub', href: 'https://github.com/ElSaeed2005/forma' }],
    },
    {
        id: 'pulse', nav: 'pulse', no: '04', kind: 'Frontend', name: 'PULSE', sub: 'Analytics dashboard',
        tagline: 'A dashboard where the charts are hand-built SVG.',
        accent: '#3b2f9e', logo: pulseD, logoLabel: 'Overview', logoAlt: 'PULSE dashboard overview',
        blocks: [
            ['The brief', 'An analytics dashboard, built to practise data display without a charting library.'],
            ['What it does', 'Revenue chart, traffic sources, weekly users and activity, with 7, 30 and 90 day ranges and a dark and light theme.'],
            ['Notes', 'Sample data. Every chart is drawn in SVG by hand.'],
        ],
        spec: [['Project', 'PULSE'], ['Type', 'React dashboard'], ['Charts', 'Hand-built SVG'], ['Data', 'Sample data']],
        shots: [], app: { d: pulseD, m: pulseM, dAlt: 'PULSE on desktop', mAlt: 'PULSE on a phone' },
        links: [{ label: 'Live demo', href: 'https://elsaeed2005.github.io/pulse/' }, { label: 'Source on GitHub', href: 'https://github.com/ElSaeed2005/pulse' }],
    },
    {
        id: 'calma', nav: 'calma', no: '05', kind: 'Frontend', name: 'CALMA', sub: 'Clinic booking',
        tagline: 'Care that fits your calendar.',
        accent: '#0f5f52', logo: calmaD, logoLabel: 'Booking page', logoAlt: 'Calma booking page',
        blocks: [
            ['The brief', 'An appointment booking app for a clinic in Cairo, built to practise multi-step forms.'],
            ['What it does', 'A four step flow: service, date and time, details, done. A separate page lists the appointments.'],
            ['Notes', 'Sample clinic and sample slots. Nothing is sent anywhere.'],
        ],
        spec: [['Project', 'Calma'], ['Type', 'React booking app'], ['Flow', 'Four steps'], ['Data', 'Sample slots']],
        shots: [], app: { d: calmaD, m: calmaM, dAlt: 'Calma on desktop', mAlt: 'Calma on a phone' },
        links: [{ label: 'Live demo', href: 'https://elsaeed2005.github.io/calma/' }, { label: 'Source on GitHub', href: 'https://github.com/ElSaeed2005/calma' }],
    },
];

function Nav({ active, count }: { active: string; count: string }) {
    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const [open, setOpen] = useState(false);
    return <div className={'pf-nav' + (open ? ' is-open' : '')}>
        <nav className="pf-pills" aria-label="Sections">
            {NAV.map((id) => <a key={id} href={`#${id}`} onClick={(e) => { setOpen(false); go(id)(e); }} className={id === active ? 'is-on' : ''} aria-current={id === active ? 'true' : undefined}>{NAV_LABEL[id]}</a>)}
        </nav>
        <button type="button" className="pf-menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'CLOSE' : 'MENU'}</button>
        <span className="pf-cur">{NAV_LABEL[active]}</span>
        <span className="pf-count">{count}</span>
    </div>;
}

function Head({ left, right }: { left: string; right: string }) {
    return <div className="pf-head"><span>{left}</span><span>{right}</span><i className="pf-tick pf-tl" /><i className="pf-tick pf-tr" /></div>;
}

function Strip({ items }: { items: Spec[] }) {
    return <div className="pf-strip">
        <div className="pf-ruler" />
        <div className="pf-cols">{items.map(([k, v], i) => <div key={k} className="pf-col"><small>{String(i + 1).padStart(2, '0')}</small><em>{k}</em><b>{v}</b></div>)}</div>
    </div>;
}

function Cover() {
    return <section id="home" className="pf-sec pf-cover" data-nav="home">
        <Nav active="home" count="01" />
        <Head left="(01)  COVER" right="2026 / EDITION" />
        <div className="pf-hero">
            <div className="pf-giant" aria-label="Portfolio">PORTFOLIO</div>
            <figure className="pf-portrait">
                <img src={portrait} alt="Portrait of Mohamed El Saeed" />
                <figcaption><span>+ MOHAMED EL SAEED</span><span>CAIRO</span></figcaption>
            </figure>
        </div>
        <div className="pf-who">
            <div><h1>MOHAMED EL SAEED</h1><p aria-label="Motion designer and frontend developer"><Scramble words={['MOTION DESIGNER', 'FRONTEND DEVELOPER']} /></p></div>
            <div className="pf-who-r"><h2>PORTFOLIO</h2><p>SELECTED WORK</p></div>
        </div>
        <Strip items={[['Portfolio', '2026 Edition'], ['Discipline', 'Motion and frontend'], ['Inside', 'Projects 01 to 05'], ['Contents', 'About and selected work']]} />
    </section>;
}

function About() {
    return <section id="about" className="pf-sec pf-about" data-nav="about">
        <Nav active="about" count="02" />
        <div className="pf-ghost" aria-hidden="true">ABOUT</div>
        <h2 className="pf-name">Mohamed <span>El Saeed</span></h2>
        <div className="pf-about-row">
            <p className="pf-lede">I design motion for stories, brands and social, and I build interfaces in React. This portfolio shows both: two motion pieces and three small web apps.</p>
            <div className="pf-role">(02)  ABOUT<br /><b>MOTION DESIGNER<br />FRONTEND DEVELOPER</b></div>
        </div>
        <Strip items={[['Focus', 'Motion graphics'], ['Also', 'Frontend with React'], ['Based in', 'Cairo, Egypt'], ['Stack', 'React, Framer Motion']]} />
    </section>;
}

function Case({ p }: { p: Project }) {
    const idx = projects.indexOf(p);
    const cnt = String(3 + idx).padStart(2, '0');
    return <>
        <section id={p.id} className="pf-sec pf-case" data-nav={p.nav} style={{ ['--acc' as string]: p.accent }}>
            <Nav active={p.nav} count={cnt} />
            <Head left={`(${cnt})  PROJECT ${p.no}`} right="CASE STUDY" />
            <div className="pf-case-grid">
                <div className="pf-case-l">
                    <small className="pf-kicker">{p.kind.toUpperCase()}</small>
                    <h2 className="pf-title" style={{ fontSize: p.name.length > 8 ? 'clamp(54px, 8.5vw, 120px)' : undefined }}>{p.name}</h2>
                    {p.sub && <p className="pf-sub" lang={/[\u0600-\u06FF]/.test(p.sub) ? 'ar' : 'en'}>{p.sub}</p>}
                    <figure className="pf-panel">
                        <figcaption><span>{p.logoLabel.toUpperCase()}</span></figcaption>
                        <img src={p.logo} alt={p.logoAlt} loading="lazy" />
                        <i className="pf-c pf-c1" /><i className="pf-c pf-c2" /><i className="pf-c pf-c3" /><i className="pf-c pf-c4" />
                    </figure>
                </div>
                <div className="pf-case-r">
                    <small className="pf-kicker">TAGLINE</small>
                    <p className="pf-tag" lang={/[\u0600-\u06FF]/.test(p.tagline) ? 'ar' : 'en'}>{p.tagline}</p>
                    {p.taglineAr && <p className="pf-tag-ar" lang="ar">{p.taglineAr}</p>}
                    {p.blocks.map(([h, t], i) => <div key={h} className="pf-block">
                        <h3><i>{String(i + 1).padStart(2, '0')}</i>{h.toUpperCase()}</h3>
                        <p>{t}</p>
                    </div>)}
                    {p.links && <div className="pf-links">{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} <span aria-hidden="true">↗</span></a>)}</div>}
                </div>
            </div>
            <Strip items={p.spec} />
        </section>
        <section className="pf-sec pf-gal" data-nav={p.nav} style={{ ['--acc' as string]: p.accent }}>
            <Nav active={p.nav} count={cnt} />
            <Head left={`(${cnt})  PROJECT ${p.no}`} right={p.app ? 'SELECTED SCREENS' : 'SELECTED FRAMES'} />
            {p.app ? <div className="pf-app">
                <figure className="pf-shot pf-shot-d"><img src={p.app.d} alt={p.app.dAlt} loading="lazy" /><figcaption><span>+ 01  DESKTOP</span><span>1440 PX</span></figcaption></figure>
                <figure className="pf-shot pf-shot-m"><img src={p.app.m} alt={p.app.mAlt} loading="lazy" /><figcaption><span>+ 02  PHONE</span><span>390 PX</span></figcaption></figure>
            </div> : <div className="pf-mosaic">
                {p.shots.map((s, i) => <figure key={s.no} className={`pf-shot pf-m${i + 1}`}><img src={s.src} alt={s.alt} loading="lazy" /><figcaption><span>+ {s.no}  {s.label.toUpperCase()}</span><span>{s.tag.toUpperCase()}</span></figcaption></figure>)}
            </div>}
        </section>
    </>;
}


const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+';
function Scramble({ words }: { words: string[] }) {
    const [txt, setTxt] = useState(words[0]);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTxt(words.join(' AND ')); return; }
        let wi = 0, raf = 0, timer = 0;
        const run = () => {
            const from = words[wi % words.length], to = words[(wi + 1) % words.length]; wi++;
            const len = Math.max(from.length, to.length); const t0 = performance.now(); const dur = 900;
            const tick = (now: number) => {
                const k = Math.min(1, (now - t0) / dur);
                let out = '';
                for (let i = 0; i < len; i++) {
                    const done = i / len < k;
                    const ch = done ? (to[i] ?? '') : (from[i] === ' ' || to[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]);
                    out += ch;
                }
                setTxt(out.trimEnd());
                if (k < 1) raf = requestAnimationFrame(tick); else timer = window.setTimeout(run, 2200);
            };
            raf = requestAnimationFrame(tick);
        };
        timer = window.setTimeout(run, 1800);
        return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
    }, [words]);
    return <>{txt}</>;
}

const TOOLS = ['React', 'Framer Motion', 'Vite', 'CSS', 'HTML', 'Photoshop', 'Illustrator', 'Motion graphics', 'Kinetic type', 'Logo reveals', 'Scriptwriting', 'Arabic type'];
const BALL_COLORS = ['#6f4bd8', '#e0572f', '#2f9e8a', '#d9a441', '#3b82c4', '#c4467a'];

function Toolkit() {
    const wrap = useRef<HTMLDivElement>(null);
    const cv = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = cv.current!, box = wrap.current!;
        const ctx = canvas.getContext('2d')!;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let W = 0, H = 0, dpr = 1, raf = 0, running = false, started = false;
        type B = { x: number; y: number; vx: number; vy: number; r: number; t: string; c: string };
        let balls: B[] = [];
        const ptr = { x: -999, y: -999, on: false };
        const resize = () => {
            dpr = Math.min(2, window.devicePixelRatio || 1);
            W = box.clientWidth; H = box.clientHeight;
            canvas.width = W * dpr; canvas.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const base = Math.max(34, Math.min(62, W / 15));
            balls = TOOLS.map((t, i) => ({ x: W * (0.15 + 0.7 * ((i * 0.61803) % 1)), y: -base * (1 + i * 1.6), vx: 0, vy: 0, r: base * (t.length > 9 ? 1.18 : t.length > 5 ? 1.02 : 0.86), t, c: BALL_COLORS[i % BALL_COLORS.length] }));
            if (started && reduce) { for (let i = 0; i < 600; i++) step(); draw(); }
        };
        const step = () => {
            for (const b of balls) {
                b.vy += 0.42; b.vx *= 0.995; b.vy *= 0.995;
                if (ptr.on) {
                    const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), R = b.r + 90;
                    if (d < R && d > 0.1) { const f = (1 - d / R) * 2.4; b.vx += (dx / d) * f; b.vy += (dy / d) * f; }
                }
                b.x += b.vx; b.y += b.vy;
                if (b.x < b.r) { b.x = b.r; b.vx *= -0.6; } if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.6; }
                if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -0.55; b.vx *= 0.98; }
            }
            for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
                const a = balls[i], b = balls[j]; const dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy), m = a.r + b.r;
                if (d < m && d > 0.01) {
                    const nx = dx / d, ny = dy / d, o = (m - d) / 2;
                    a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
                    const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                    if (rv < 0) { const imp = -rv * 0.85; a.vx -= nx * imp; a.vy -= ny * imp; b.vx += nx * imp; b.vy += ny * imp; }
                }
            }
        };
        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            for (const b of balls) {
                const g = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.1, b.x, b.y, b.r);
                g.addColorStop(0, '#ffffffcc'); g.addColorStop(0.18, b.c); g.addColorStop(1, '#0a0a0a');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
                ctx.fillStyle = '#f3efe8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                const fs = Math.max(10, b.r * 0.27); ctx.font = `700 ${fs}px PfMono, monospace`;
                const words = b.t.split(' ');
                if (words.length > 1) { ctx.fillText(words[0].toUpperCase(), b.x, b.y - fs * 0.6); ctx.fillText(words.slice(1).join(' ').toUpperCase(), b.x, b.y + fs * 0.7); }
                else ctx.fillText(b.t.toUpperCase(), b.x, b.y);
            }
        };
        const loop = () => { if (!running) return; step(); step(); draw(); raf = requestAnimationFrame(loop); };
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { started = true; if (reduce) { resize(); } else if (!running) { running = true; loop(); } }
            else { running = false; cancelAnimationFrame(raf); }
        }, { threshold: 0.2 });
        io.observe(box);
        const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; };
        const leave = () => { ptr.on = false; };
        canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerleave', leave); canvas.addEventListener('pointerup', leave);
        const ro = new ResizeObserver(resize); ro.observe(box); resize();
        return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('pointerup', leave); };
    }, []);
    return <section id="toolkit" className="pf-sec pf-tool" data-nav="toolkit">
        <Nav active="toolkit" count="08" />
        <Head left="(08)  TOOLKIT" right="PLAY WITH IT" />
        <h2 className="pf-title pf-tool-title">MY TOOLKIT</h2>
        <div className="pf-tool-box" ref={wrap}>
            <canvas ref={cv} role="img" aria-label={'Tools I use: ' + TOOLS.join(', ')} />
        </div>
    </section>;
}

function Fx() {
    useEffect(() => {
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const root = document.querySelector('.pf') as HTMLElement;
        const orb = document.querySelector('.pf-orb') as HTMLElement | null;
        const bar = document.querySelector('.pf-prog') as HTMLElement | null;
        // split titles into letters
        document.querySelectorAll<HTMLElement>('.pf-title, .pf-name, .pf-thanks').forEach((el) => {
            if (el.dataset.split) return; el.dataset.split = '1';
            let n = 0;
            const walk = (node: Node) => {
                Array.from(node.childNodes).forEach((c) => {
                    if (c.nodeType === 3) {
                        const frag = document.createDocumentFragment();
                        for (const ch of (c.textContent || '')) { const s = document.createElement('span'); s.className = 'pf-ch'; s.style.setProperty('--i', String(n++)); s.textContent = ch === ' ' ? '\u00a0' : ch; frag.appendChild(s); }
                        node.replaceChild(frag, c);
                    } else walk(c);
                });
            };
            walk(el);
        });
        let tx = 0, ty = 0, ox = 0, oy = 0, raf = 0, mx = 0, my = 0, smx = 0, smy = 0;
        const onMove = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; if (orb) orb.style.opacity = '1';
            const t = e.target as HTMLElement; const hot = !!t.closest?.('a, button, .pf-tool-box'); orb?.classList.toggle('is-hot', hot); };
        const tick = () => {
            ox += (tx - ox) * 0.18; oy += (ty - oy) * 0.18; smx += (mx - smx) * 0.08; smy += (my - smy) * 0.08;
            if (orb) orb.style.transform = `translate(${ox}px, ${oy}px)`;
            root.style.setProperty('--mx', smx.toFixed(4)); root.style.setProperty('--my', smy.toFixed(4));
            // scroll-linked
            const vh = innerHeight;
            if (bar) bar.style.transform = `scaleX(${(scrollY / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4)})`;
            document.querySelectorAll<HTMLElement>('.pf-shot').forEach((f) => {
                const r = f.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
                f.style.setProperty('--p', ((r.top + r.height / 2 - vh / 2) / vh).toFixed(3));
            });
            document.querySelectorAll<HTMLElement>('.pf-sec').forEach((s) => {
                const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
                s.style.setProperty('--sp', Math.max(-1, Math.min(1, r.top / vh)).toFixed(3));
            });
            raf = requestAnimationFrame(tick);
        };
        if (!reduce) { if (fine) addEventListener('pointermove', onMove); raf = requestAnimationFrame(tick); }
        // magnetic links
        const mags = Array.from(document.querySelectorAll<HTMLElement>('.pf-links a, .pf-gh, .pf-contact a'));
        const mm = (e: PointerEvent) => { const el = e.currentTarget as HTMLElement; const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`; };
        const ml = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ''; };
        if (fine && !reduce) mags.forEach((m) => { m.addEventListener('pointermove', mm as EventListener); m.addEventListener('pointerleave', ml as EventListener); });
        return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); mags.forEach((m) => { m.removeEventListener('pointermove', mm as EventListener); m.removeEventListener('pointerleave', ml as EventListener); }); };
    }, []);
    return <><div className="pf-prog" aria-hidden="true" /><div className="pf-orb" aria-hidden="true" /></>;
}

function Contact() {
    return <section id="contact" className="pf-sec pf-end" data-nav="contact">
        <Nav active="contact" count="09" />
        <Head left="(09)  THANK YOU" right="CLOSING" />
        <div className="pf-end-mid">
            <div className="pf-ghost pf-ghost-ar" lang="ar" aria-hidden="true">شكراً</div>
            <small>WITH GRATITUDE</small>
            <div className="pf-thanks">Thank you</div>
            <hr />
            <div className="pf-end-name">MOHAMED EL SAEED</div>
            <div className="pf-end-ar" lang="ar">محمد السعيد</div>
            <p className="pf-end-line">MOTION DESIGNER AND FRONTEND DEVELOPER / CAIRO</p>
            <div className="pf-contact">
                <a href="https://wa.me/201023280764" target="_blank" rel="noreferrer"><small>WHATSAPP</small>+20 102 328 0764 <span aria-hidden="true">↗</span></a>
                <a href="https://www.linkedin.com/in/mohamed-esmial-728104363/" target="_blank" rel="noreferrer"><small>LINKEDIN</small>mohamed-esmial <span aria-hidden="true">↗</span></a>
                <a href="https://github.com/ElSaeed2005" target="_blank" rel="noreferrer"><small>GITHUB</small>ElSaeed2005 <span aria-hidden="true">↗</span></a>
            </div>
        </div>
        <Strip items={[['Designer', 'Mohamed El Saeed'], ['Based in', 'Cairo, Egypt'], ['Discipline', 'Motion and frontend'], ['Portfolio', '2026']]} />
    </section>;
}

export function App() {
    const root = useRef<HTMLDivElement>(null);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const el = root.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;
        setReady(true);
        const io = new IntersectionObserver((entries) => {
            for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        }, { threshold: 0.08 });
        el.querySelectorAll('.pf-sec').forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, []);
    return <div ref={root} className={`pf ${ready ? 'pf-anim' : ''}`}>
        <Cover />
        <About />
        {projects.map((p) => <Case key={p.id} p={p} />)}
        <Toolkit />
        <Contact />
        <Fx />
    </div>;
}
