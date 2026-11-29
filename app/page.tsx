"use client";

import { useEffect, useRef, useState, type TouchEvent as ReactTouchEvent, type WheelEvent as ReactWheelEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";

const eventTime = new Date("2026-12-25T11:00:00+05:30").getTime();
const mapUrl = "https://www.google.com/maps/search/?api=1&query=M+Inn+Hotels%2C+257+Mettupalayam+Road%2C+Opposite+Saibaba+Kovil%2C+Coimbatore+641043";
const mapEmbedUrl = "https://www.google.com/maps?q=M+Inn+Hotels%2C+257+Mettupalayam+Road%2C+Opposite+Saibaba+Kovil%2C+Coimbatore+641043&output=embed";
const dateStagger: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.13, delayChildren: 0.12 } } };
const dateReveal: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)", clipPath: "inset(0 0 100% 0)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)", transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } },
};
const dateNumberReveal: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.84, rotateX: 8 },
  visible: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { type: "spring", stiffness: 115, damping: 15 } },
};
const venuePhotoReveal: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.965 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const coverText: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)", clipPath: "inset(0 0 100% 0)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)", transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};
const screenZoom: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const datePanelReveal: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delayChildren: 0.16, staggerChildren: 0.12 } },
};

function Lotus({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 44" fill="none" aria-hidden="true"><path d="M32 39C18 30 20 17 32 5c12 12 14 25 0 34Z"/><path d="M29 38C15 35 7 26 9 14c12 2 20 10 20 24ZM35 38c14-3 22-12 20-24-12 2-20 10-20 24ZM31 40C18 43 8 40 4 32c9-4 18-2 27 8ZM33 40c13 3 23 0 27-8-9-4-18-2-27 8Z"/><path d="M9 41h46"/></svg>;
}

function ScrollCue({ href, label }: { href: string; label: string }) {
  return <a className="screen-scroll-cue" href={href} aria-label={label}><span>{label}</span><i aria-hidden="true">↓</i></a>;
}

function Countdown({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    setRemaining(eventTime - Date.now());
    const timer = window.setInterval(() => setRemaining(eventTime - Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.floor(remaining / 1000));
  const units = [Math.floor(seconds / 86400), Math.floor((seconds % 86400) / 3600), Math.floor((seconds % 3600) / 60), seconds % 60];
  return <motion.div className="countdown" variants={dateStagger} aria-label={`${units[0]} days, ${units[1]} hours, ${units[2]} minutes and ${units[3]} seconds remaining`}>
    {units.map((value, index) => <motion.div className="count-unit" variants={dateReveal} key={index}><motion.span className="count-value" key={value} initial={reducedMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.22 }}>{String(value).padStart(2, "0")}</motion.span><span className="count-label">{["Days", "Hours", "Minutes", "Seconds"][index]}</span></motion.div>)}
  </motion.div>;
}

function Invitation() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const openingTransitionTimer = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    void audio.play().then(() => setMusicOn(true)).catch(() => undefined);
    return () => { audio.pause(); };
  }, []);

  useEffect(() => () => {
    if (openingTransitionTimer.current !== null) window.clearTimeout(openingTransitionTimer.current);
  }, []);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setMusicOn(true);
    } catch {
      setMusicOn(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
      return;
    }
    await startMusic();
  };

  const openInvitation = () => {
    if (opening || opened) return;
    void startMusic();
    setOpening(true);
    openingTransitionTimer.current = window.setTimeout(() => setOpened(true), reducedMotion ? 0 : 1100);
  };

  const skipOpening = () => {
    void startMusic();
    setOpened(true);
  };

  const handleCoverTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };

  const handleCoverTouchEnd = (event: ReactTouchEvent<HTMLElement>) => {
    const startY = touchStartY.current;
    touchStartY.current = null;
    const endY = event.changedTouches[0]?.clientY;
    if (startY !== null && endY !== undefined && startY - endY > 48) openInvitation();
  };

  const handleCoverWheel = (event: ReactWheelEvent<HTMLElement>) => {
    if (event.deltaY > 24) openInvitation();
  };

  useEffect(() => {
    if (!opened) return;
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("is-visible"); }), { threshold: 0.16 });
    document.querySelectorAll(".reveal").forEach((element) => reveal.observe(element));
    return () => reveal.disconnect();
  }, [opened]);

  const shareInvitation = () => {
    const text = "We warmly invite you to Vivaan's ear piercing ceremony on 25 December 2026 at 11:00 AM at M Inn Hotel, Coimbatore.";
    window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + window.location.href)}`, "_blank", "noopener,noreferrer");
  };

  return <main>
    <audio ref={audioRef} src="/reel-audio-21725.mp3" loop preload="auto" aria-hidden="true" />
    <AnimatePresence>
      {!opened && <motion.section className={`opening ${opening ? "opening-active" : ""}`} initial={{ opacity: 1 }} exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.035, filter: reducedMotion ? "none" : "blur(7px)" }} transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.76, 0, 0.24, 1] }} aria-label="Event invitation cover" onTouchStart={handleCoverTouchStart} onTouchEnd={handleCoverTouchEnd} onWheel={handleCoverWheel}>
        <motion.div className="opening-photo" aria-hidden="true" initial={reducedMotion ? false : { opacity: 0, scale: 1.055 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reducedMotion ? 0 : 1.7, ease: [0.2, 0.7, 0.2, 1] }}/>
        <div className="opening-glow" aria-hidden="true"/>
        <div className="opening-sparkles" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i}/>)}</div>
        <div className="opening-device-frame" aria-hidden="true"/>
        <motion.div className="opening-copy" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.16, delayChildren: reducedMotion ? 0 : 0.45 } } }}>
          <motion.div variants={coverText}><Lotus className="opening-lotus"/></motion.div>
          <motion.h1 variants={coverText}><strong>Ear Piercing</strong><em>Ceremony</em></motion.h1>
        </motion.div>
        <button className="seal-hotspot" onClick={openInvitation} disabled={opening} aria-label={opening ? "Opening invitation" : "Touch the lotus seal to open the invitation"}/>
        <motion.button type="button" className="opening-prompt" onClick={openInvitation} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 1.05 }}>Tap to open <span aria-hidden="true">↑</span></motion.button>
        <button className="skip-icon" onClick={skipOpening} aria-label="Skip opening and view invitation">↓</button>
      </motion.section>}
    </AnimatePresence>

    {opened && <>
      <motion.section className="hero" id="home" initial={reducedMotion ? false : "hidden"} animate="visible" variants={screenZoom}>
        <div className="hero-art" aria-hidden="true"/><div className="hero-device-frame" aria-hidden="true"/>
        <div className="invitation-floral-effects" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i}/>)}</div>
        <motion.div className="hero-content" variants={dateStagger} initial={reducedMotion ? false : "hidden"} animate="visible">
          <motion.div className="hero-blessing" variants={dateReveal}><Lotus className="hero-blessing-mark"/><p>With love and joy</p></motion.div>
          <motion.p className="hero-parents" variants={dateReveal}>Prasanth <span>&amp;</span> Tharani Priya</motion.p>
          <motion.p className="hero-invitation-line" variants={dateReveal}>Invite you to celebrate a special<br/>milestone in the life of their son</motion.p>
          <motion.div className="hero-name-lockup" variants={dateNumberReveal}><span className="hero-leaf" aria-hidden="true">❧</span><h1 className="hero-vivaan">Vivaan</h1><span className="hero-leaf hero-leaf-right" aria-hidden="true">❧</span></motion.div>
          <motion.p className="hero-occasion-line" variants={dateReveal}>On the occasion of his</motion.p>
          <motion.h2 className="hero-ceremony" variants={dateReveal}>Ear Piercing Ceremony</motion.h2>
          <motion.div className="hero-separator" variants={dateReveal}><span/><Lotus/><span/></motion.div>
        </motion.div>
        <ScrollCue href="#date" label="Scroll down for the date" />
      </motion.section>

      <header className="site-header"><a href="#home" className="brand" aria-label="Vivaan, home"><Lotus/> <span>V</span></a><nav aria-label="Main navigation"><a href="#date">The Date</a><a href="#venue">Venue</a><a href="#thank-you">Thank You</a></nav><button className="music-toggle" onClick={toggleMusic} aria-pressed={musicOn} aria-label={musicOn ? "Turn instrumental music off" : "Turn instrumental music on"}><span className={`sound-icon ${musicOn ? "sound-playing" : ""}`}>♫</span><span>{musicOn ? "Music on" : "Music off"}</span></button></header>

      <motion.section className={`date-section ${dateRevealed ? "date-revealed" : ""}`} id="date" initial={reducedMotion ? false : "hidden"} whileInView={reducedMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.4 }} variants={screenZoom}>
        <motion.div className="date-art" aria-hidden="true" variants={{ hidden: { scale: 1.045 }, visible: { scale: 1, transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } } }}/><div className="date-device-frame" aria-hidden="true"/>
        <div className="date-floral-effects" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i}/>)}</div>
        <AnimatePresence mode="wait" initial={false}>
        {!dateRevealed ? <motion.button key="date-prompt" className="date-reveal-trigger" onClick={() => setDateRevealed(true)} aria-label="Reveal the date and countdown" initial={reducedMotion ? false : { opacity: 0, scale: 0.82 }} animate={{ opacity: 1, scale: 1 }} exit={reducedMotion ? undefined : { opacity: 0, scale: 1.16, filter: "blur(5px)" }} transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
          <span className="date-reveal-seal"><Lotus/></span><span className="date-reveal-label">Tap to reveal</span>
        </motion.button> : <motion.div key="date-details" className="date-inner" variants={datePanelReveal} initial={reducedMotion ? false : "hidden"} animate="visible" exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}>
          <motion.p className="date-kicker" variants={dateReveal}>Save the date</motion.p>
          <motion.div className="date-rule" variants={dateReveal}><span/><Lotus/><span/></motion.div>
          <motion.div className="date-lockup" variants={dateStagger}><motion.span className="date-number" variants={dateNumberReveal}>25</motion.span><motion.span className="date-month" variants={dateReveal}>December</motion.span><motion.div className="date-year-row" variants={dateReveal}><span/><span className="date-year">2026</span><span/></motion.div></motion.div>
          <motion.p className="date-weekday" variants={dateReveal}>Friday</motion.p>
          <motion.p className="date-occasion" variants={dateReveal}>Ear Piercing Ceremony</motion.p>
          <motion.p className="date-time" variants={dateReveal}>11:00 AM <span>—</span> 12:00 PM</motion.p>
          <Countdown reducedMotion={Boolean(reducedMotion)}/>
        </motion.div>}
        </AnimatePresence>
        {dateRevealed && <ScrollCue href="#venue" label="Scroll down for the venue" />}
      </motion.section>

      <motion.section className="venue-section section-pad" id="venue" initial={reducedMotion ? false : "hidden"} whileInView={reducedMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.35 }} variants={screenZoom}>
        <motion.div className="venue-art-background" aria-hidden="true" variants={{ hidden: { scale: 1.035 }, visible: { scale: 1, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] } }}}/><div className="venue-device-frame" aria-hidden="true"/>
        <motion.div className="venue-card" variants={dateStagger}>
          <motion.p className="venue-overline" variants={dateReveal}>Our venue</motion.p>
          <motion.h2 variants={dateReveal}>M Inn Hotel</motion.h2>
          <div className="venue-information">
            <motion.div className="venue-location-card" variants={dateReveal}>
              <span className="venue-pin" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></svg></span>
              <div><p className="venue-area">Saibaba Colony</p><address>#257 Mettupalayam Road<br/>Opp. Saibaba Kovil, Coimbatore 641043</address></div>
            </motion.div>
            <motion.figure className="venue-hotel-photo" variants={venuePhotoReveal}><img src="/m-inn-venue-sketch.jpg" alt="Watercolor illustration of the M Inn Hotel in Coimbatore"/></motion.figure>
            <motion.a className="venue-directions" variants={dateReveal} whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }} whileTap={reducedMotion ? undefined : { scale: 0.985 }} href={mapUrl} target="_blank" rel="noreferrer"><span>➤</span> Get directions <span className="venue-external">↗</span></motion.a>
            <motion.div className="venue-map-heading" variants={dateReveal}><p>Map preview</p></motion.div>
            <motion.div className="venue-illustration" variants={dateReveal}>
              <iframe className="venue-map-embed" title="Google Map showing M Inn Hotel in Saibaba Colony, Coimbatore" src={mapEmbedUrl} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/>
            </motion.div>
          </div>
          <ScrollCue href="#thank-you" label="Scroll down to continue" />
        </motion.div>
      </motion.section>
      <motion.section className="thanks-section" id="thank-you" initial={reducedMotion ? false : "hidden"} whileInView={reducedMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.4 }} variants={screenZoom} aria-labelledby="thanks-title">
        <motion.div className="thanks-art" aria-hidden="true" variants={{ hidden: { scale: 1.04 }, visible: { scale: 1, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] } }}}/><div className="thanks-device-frame" aria-hidden="true"/>
        <motion.div className="thanks-copy" variants={dateStagger}>
          <motion.div className="thanks-lotus-wrap" variants={dateReveal}><Lotus className="thanks-lotus"/></motion.div>
          <motion.p className="thanks-kicker" variants={dateReveal}>With love and gratitude</motion.p>
          <motion.h2 id="thanks-title" variants={dateNumberReveal}>Thank You</motion.h2>
          <motion.div className="thanks-rule" variants={dateReveal}><span/><i>✦</i><span/></motion.div>
          <motion.p className="thanks-message" variants={dateReveal}>Your love and blessings mean so much to our family.</motion.p>
          <motion.p className="thanks-signoff" variants={dateReveal}>With love,</motion.p>
          <motion.p className="thanks-family" variants={dateReveal}>Prasanth <span>·</span> Tharani Priya <span>·</span> Vivaan</motion.p>
        </motion.div>
      </motion.section>
      <button className="floating-share" onClick={shareInvitation} aria-label="Share invitation on WhatsApp">↗</button>
      <button className="floating-music" onClick={toggleMusic} aria-pressed={musicOn} aria-label={musicOn ? "Pause invitation music" : "Play invitation music"}><span className={musicOn ? "sound-playing" : ""}>{musicOn ? "♫" : "♪"}</span></button>
    </>}
  </main>;
}

export default Invitation;
