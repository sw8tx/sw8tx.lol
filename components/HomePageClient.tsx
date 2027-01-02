"use client";

import { useEffect, useRef, useState } from "react";

const DISCORD = "Sparkledev";
const MESSAGE_LIMIT = 1000;

type Kind = "Thumbnail" | "3D model" | "Scene";

type Piece = {
  slug: string;
  title: string;
  kind: Kind;
  alt: string;
  width: number;
  height: number;
  single?: boolean;
  tall?: boolean;
  /* playing time; set when /work/<slug>.mp4 exists */
  video?: string;
};

const work: Piece[] = [
  {
    slug: "locker-hunt",
    title: "Locker hunt",
    kind: "Scene",
    alt: "A scared white blocky character hides by school lockers with a flashlight while a tall black creature with a glowing grin leans around the corner.",
    width: 1600,
    height: 900,
  },
  {
    slug: "spider-gate",
    title: "Slime spider gate",
    kind: "3D model",
    alt: "A stone gate dripping with green slime, with a spider web between the pillars and a purple spider on the chain.",
    width: 720,
    height: 1280,
    single: true,
    tall: true,
    video: "0:18",
  },
  {
    slug: "snow-limo",
    title: "Snow limo",
    kind: "Scene",
    alt: "A green and gold limousine with a SPARKLE plate bursts through deep snow inside an old hangar.",
    width: 720,
    height: 1280,
    single: true,
    video: "0:20",
  },
  {
    slug: "sandwich-shop",
    title: "Sandwich shop",
    kind: "Thumbnail",
    alt: "Before and after split: a chef sells a sandwich for $5 in a cracked storeroom, then serves customers in a bright bakery for $250,000.",
    width: 1600,
    height: 900,
  },
  {
    slug: "lion-grab",
    title: "Lion grab",
    kind: "Thumbnail",
    alt: "First-person view of two blocky hands reaching for a startled low-poly lion standing in a yellow ring.",
    width: 1600,
    height: 900,
  },
  {
    slug: "rank-climb",
    title: "Rank 30 to rank 1",
    kind: "Thumbnail",
    alt: "Split image: a frog-hat Roblox player with a pistol behind a broken snowy barricade as #30, and the same player crowned with a golden shotgun and treasure as #1 while a horned rival waves a white flag.",
    width: 1600,
    height: 900,
  },
  {
    slug: "barn-kick",
    title: "Barn kick",
    kind: "Thumbnail",
    alt: "A grinning Roblox player slides through mud in a barn and kicks a dirty soccer ball while an angry chicken flies at him and a noob falls over in the straw.",
    width: 1600,
    height: 900,
  },
  {
    slug: "coder-upgrade",
    title: "Coder upgrade",
    kind: "Thumbnail",
    alt: "Split image: a player sits on a cardboard box typing on an old laptop for +1, next to the same player in a gaming chair at a glowing multi-monitor setup in a busy office earning +999B/s.",
    width: 1600,
    height: 900,
  },
  {
    slug: "hammer-smash",
    title: "Hammer smash",
    kind: "Thumbnail",
    alt: "Split image: a nervous noob taps an egg with a wooden hammer for +$1, while a grinning player smashes lava with a flaming golden hammer for +$5B next to a rainbow dragon and a golden egg.",
    width: 1600,
    height: 900,
  },
  {
    slug: "crown-steal",
    title: "Crown steal",
    kind: "Thumbnail",
    alt: "A frog-hat Roblox player leaps through a snowy blocky world and snatches the golden crown off a shocked red samurai while a penguin watches.",
    width: 1600,
    height: 900,
  },
  {
    slug: "samurai-callout",
    title: "Samurai callout",
    kind: "Thumbnail",
    alt: "A smug frog-hat Roblox player points at a crying red samurai hiding behind a wooden barricade in the snow.",
    width: 1600,
    height: 900,
  },
  {
    slug: "frog-icon",
    title: "Game icon",
    kind: "Thumbnail",
    alt: "Square game icon: a grinning frog-hat Roblox player wearing a golden crown, with a panicked red samurai behind him.",
    width: 1600,
    height: 900,
    single: true,
  },
  {
    slug: "tiger-grab",
    title: "Tiger grab",
    kind: "Thumbnail",
    alt: "A grinning Roblox player stretches a giant white arm across a blocky farm to grab a screaming tiger while a pig and a cow watch.",
    width: 1600,
    height: 900,
  },
  {
    slug: "forge-totems",
    title: "Forge totems",
    kind: "3D model",
    alt: "Glowing low-poly totem towers in purple, gold, white and teal standing on a grass field at night in a Roblox game.",
    width: 958,
    height: 433,
    single: true,
  },
  {
    slug: "mystery-house",
    title: "Mystery house",
    kind: "3D model",
    alt: "A low-poly wizard shop with a purple pointed-hat roof, a glowing pink clock and a magic circle by the door.",
    width: 1600,
    height: 900,
    single: true,
  },
  {
    slug: "model-set",
    title: "Downforge model set",
    kind: "3D model",
    alt: "Every model from the game Downforge laid out on one floor: floating islands, houses, trees, props and tools.",
    width: 1600,
    height: 900,
    single: true,
  },
];

const FEATURE = "snow-limo";
const rotation = ["locker-hunt", "rank-climb", "hammer-smash", "coder-upgrade", "barn-kick", "crown-steal", "sandwich-shop", "samurai-callout", "tiger-grab", "lion-grab", "forge-totems", "mystery-house"];

function small(piece: Piece) {
  return piece.single ? `/work/${piece.slug}.webp` : `/work/${piece.slug}-sm.webp`;
}

const services: { kind: Kind; title: string; text: string; items: string[] }[] = [
  {
    kind: "Thumbnail",
    title: "Thumbnails",
    text: "Made to still read when it's tiny on a phone.",
    items: ["Game thumbnails in 1920×1080", "Game icons", "Game pass and product icons", "Before/after splits and POV shots"],
  },
  {
    kind: "3D model",
    title: "3D models",
    text: "Sized for Roblox and ready to drop into Studio.",
    items: ["Props and weapons", "Characters and pets", "Buildings and map pieces", "Sets, like the forge totems"],
  },
  {
    kind: "Scene",
    title: "Scenes",
    text: "Rendered shots and short clips, like the snow limo.",
    items: ["Rendered key art", "Short animated loops", "Trailer shots", "Ad creatives"],
  },
];

type CopyState = { key: string; ok: boolean } | null;

function useCopy() {
  const [state, setState] = useState<CopyState>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  async function copy(text: string, key: string) {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      ok = false;
    }
    setState({ key, ok });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState(null), 2200);
  }

  return { state, copy };
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function HomePageClient() {
  const { state, copy } = useCopy();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<Piece | null>(null);
  const [shown, setShown] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const heroVideo = useRef<HTMLVideoElement>(null);
  const [kind, setKind] = useState<Kind>("Thumbnail");
  const [brief, setBrief] = useState("");
  const year = new Date().getFullYear();

  const feature = work.find((piece) => piece.slug === FEATURE)!;
  const gallery = work.filter((piece) => piece.slug !== FEATURE);
  const rotating = rotation.map((slug) => work.find((piece) => piece.slug === slug)!);

  useEffect(() => {
    if (reduced) {
      heroVideo.current?.pause();
      return;
    }
    heroVideo.current?.play().catch(() => {});
    const id = setInterval(() => setShown((index) => (index + 1) % rotation.length), 2600);
    return () => clearInterval(id);
  }, [reduced]);

  function showPiece(piece: Piece) {
    setOpen(piece);
    dialogRef.current?.showModal();
  }

  function discordLabel(key: string, idle: string) {
    if (state?.key !== key) return idle;
    return state.ok ? `Copied ${DISCORD}` : `Copy blocked. Username: ${DISCORD}`;
  }

  function discordButton(id: string, idle = "Copy Discord") {
    return (
      <button type="button" className="btn btn-pink" onClick={() => copy(DISCORD, id)}>
        {discordLabel(id, idle)}
      </button>
    );
  }

  const message = `Hey ${DISCORD}, I'd like a ${kind.toLowerCase()}.\n\n${brief.trim()}`;
  const toast = state ? (state.ok ? (state.key === "brief" ? "Message copied. Paste it in a Discord DM." : `Copied ${DISCORD}`) : `Copy blocked. The Discord username is ${DISCORD}.`) : "";

  return (
    <div className="home">
      <header className="topbar">
        <a className="brand" href="#top">
          <img src="/logo-transparent.png" alt="" width={28} height={28} />
          Sparkle
        </a>
        <nav className="topnav" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        {discordButton("top", DISCORD)}
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1>Roblox thumbnails, models and scenes.</h1>
            <p className="lede">
              I do thumbnails and icons for Roblox games, plus the 3D models and rendered scenes behind them.
              Everything below is my own work. Send me your idea on Discord and I&apos;ll tell you the price.
            </p>
            <div className="actions">
              <a className="btn btn-black" href="#work">
                See the work
              </a>
              {discordButton("hero")}
            </div>
          </div>

          <div className="stage">
            <button
              type="button"
              className="feature"
              onClick={() => showPiece(feature)}
              aria-label={`Play ${feature.title} with sound, ${feature.video}`}
            >
              <video
                ref={heroVideo}
                src={`/work/${feature.slug}.mp4`}
                poster={`/work/${feature.slug}.webp`}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
              <span className="feature-tag">My biggest project: {feature.title}</span>
              <span className="sound-pill">
                <span className="play-icon" />
                Watch with sound
              </span>
            </button>

            <div className="rotator" aria-hidden="true">
              {rotating.map((piece, index) => (
                <img
                  key={piece.slug}
                  className={index === shown ? "is-on" : undefined}
                  src={small(piece)}
                  alt=""
                  width={800}
                  height={450}
                />
              ))}
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...gallery, ...gallery].map((piece, index) => (
              <img key={index} src={small(piece)} alt="" width={240} height={135} loading="lazy" />
            ))}
          </div>
        </div>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Work</h2>
            <p>Click any piece to open it. The ones with a time on them are videos.</p>
          </div>
          <ul className="gallery">
            {gallery.map((piece) => (
              <li key={piece.slug} className={piece.tall ? "is-tall" : undefined}>
                <button
                  type="button"
                  className="piece"
                  onClick={() => showPiece(piece)}
                  aria-label={piece.video ? `Play ${piece.title}, ${piece.video}` : undefined}
                >
                  <img
                    src={`/work/${piece.slug}.webp`}
                    srcSet={piece.single ? undefined : `/work/${piece.slug}-sm.webp 800w, /work/${piece.slug}.webp 1600w`}
                    sizes={piece.single ? undefined : "(max-width: 720px) 100vw, 1180px"}
                    alt={piece.alt}
                    width={piece.width}
                    height={piece.height}
                    loading="lazy"
                  />
                  {piece.video && (
                    <span className="play" aria-hidden="true">
                      <span className="play-icon" />
                      {piece.video}
                    </span>
                  )}
                  <span className="piece-caption">
                    <span>{piece.title}</span>
                    <span className="muted">{piece.kind}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <aside className="reuse-note" aria-labelledby="reuse-title">
            <h3 id="reuse-title">Don&apos;t reuse my work</h3>
            <p>
              Every piece here is mine. Reusing, reposting, editing or selling it without my permission is not allowed
              and is copyright infringement. By reusing any of it you accept a fee of 10,000 Robux. Details are in
              the <a href="/tos">Terms</a>.
            </p>
          </aside>
        </section>

        <section className="section services-band" id="services" aria-labelledby="services-title">
          <div className="section-head">
            <h2 id="services-title">What I make</h2>
            <p>No fixed price list. It depends on how much is in the piece, so ask me on Discord.</p>
          </div>
          <div className="services">
            {services.map((service) => (
              <article className="service" key={service.kind}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="text-btn"
                  onClick={() => {
                    setKind(service.kind);
                    document.getElementById("brief")?.focus();
                  }}
                >
                  Ask for a quote
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="about-card">
            <div className="about-main">
              <h2 id="about-title">About me</h2>
              <p>
                I build every model in my pieces myself. AI only gives me a rough foundation; the characters, props
                and scenes on top are mine.
              </p>
              <p className="about-small">
                Each piece is made of several layers, with models on their own layer, so I can move, swap or
                relight one part without starting over.
              </p>
              <p>
                For effects and finishing I work with Higgsfield, Canva and Figma, then send you the final files
                ready for Roblox.
              </p>
            </div>
            <dl className="about-facts">
              <div>
                <dt>Online</dt>
                <dd>11:00 to 00:00 German time</dd>
              </div>
              <div>
                <dt>No reply yet?</dt>
                <dd>I&apos;m probably asleep. I answer as soon as I&apos;m back.</dd>
              </div>
              <div>
                <dt>Paying with a gamepass?</dt>
                <dd>
                  Roblox keeps 30% of every gamepass sale. Add that on top of the price yourself, I don&apos;t cover
                  it.
                </dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Higgsfield, Canva, Figma</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="section-head">
            <h2 id="contact-title">Tell me about your game.</h2>
            <p>Write what you need, copy the message, and send it to me as a DM on Discord.</p>
          </div>

          <div className="contact-grid">
            <form
              className="brief"
              onSubmit={(event) => {
                event.preventDefault();
                copy(message, "brief");
              }}
            >
              <fieldset className="kinds">
                <legend>What do you need?</legend>
                {services.map((service) => (
                  <label key={service.kind} className={kind === service.kind ? "kind is-on" : "kind"}>
                    <input
                      type="radio"
                      name="kind"
                      value={service.kind}
                      checked={kind === service.kind}
                      onChange={() => setKind(service.kind)}
                    />
                    {service.title}
                  </label>
                ))}
              </fieldset>

              <label className="field-label" htmlFor="brief">
                Your game and what the {kind.toLowerCase()} should show
              </label>
              <textarea
                id="brief"
                value={brief}
                maxLength={MESSAGE_LIMIT}
                rows={6}
                required
                placeholder="My game is a horror escape. I want the monster peeking around a corner while the player hides."
                onChange={(event) => setBrief(event.target.value)}
              />
              <div className="brief-foot">
                <span className="muted">
                  {brief.length}/{MESSAGE_LIMIT}
                </span>
                <button type="submit" className="btn btn-black">
                  {state?.key === "brief" ? (state.ok ? "Message copied" : "Copy blocked") : "Copy message"}
                </button>
              </div>
            </form>

            <div className="handle">
              <p>Discord</p>
              <button type="button" className="handle-name" onClick={() => copy(DISCORD, "handle")}>
                {DISCORD}
              </button>
              <p>Click the name to copy it, then search for it in Discord and send a DM.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <span>(C) {year} Sparkle</span>
        <nav aria-label="Legal">
          <a href="/tos">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/refund">Refund</a>
        </nav>
      </footer>

      <p className={toast ? "toast is-on" : "toast"} role="status">
        {toast}
      </p>

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={open?.title ?? "Artwork"}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {open && (
          <>
            {open.video ? (
              <video
                src={`/work/${open.slug}.mp4`}
                poster={`/work/${open.slug}.webp`}
                width={open.width}
                height={open.height}
                controls
                autoPlay
                playsInline
                aria-label={open.alt}
              />
            ) : (
              <img src={`/work/${open.slug}.webp`} alt={open.alt} width={open.width} height={open.height} />
            )}
            <div className="viewer-bar">
              <span>
                {open.title} <span className="muted">{open.kind}</span>
              </span>
              <button type="button" className="text-btn" onClick={() => dialogRef.current?.close()}>
                Close
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
