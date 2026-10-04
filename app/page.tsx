"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock3,
  Mail,
  MapPin,
  Menu,
  MoveUpRight,
  Phone,
  Quote,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import ScrollExpand from "@/components/ScrollExpand";
import SunLogo from "@/components/SunLogo";
import Timeline, { type TimelineItem } from "@/components/ui/timeline";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu-1";

const filters = ["All", "Industrial", "Accommodation", "Education", "Commercial", "Specialist"] as const;
type Filter = (typeof filters)[number];

const projects = [
  { title: "Industrial prefab facility", category: "Industrial", image: "/projects/google-industrial.webp", detail: "A full-scale fast-track industrial building delivered with modular wall systems." },
  { title: "Phoenix PEB facility", category: "Industrial", image: "/projects/phoenix-peb.jpg", detail: "Pre-engineered steel structure developed from frame to finished industrial envelope." },
  { title: "IIT Hyderabad hostel blocks", category: "Education", image: "/projects/iit-hostel.jpg", detail: "Purpose-built accommodation blocks for a major educational campus." },
  { title: "Staff accommodation complex", category: "Accommodation", image: "/projects/staff-accommodation.jpg", detail: "High-capacity staff quarters built for an active industrial project." },
  { title: "Modular site office", category: "Commercial", image: "/projects/site-office.jpg", detail: "A finished site office with a clean, professional interior programme." },
  { title: "G+1 residential quarters", category: "Accommodation", image: "/projects/gplus-one.jpg", detail: "Two-level prefab residential quarters engineered for speed and utility." },
  { title: "School building", category: "Education", image: "/projects/school-building.jpg", detail: "Durable, low-disruption classroom infrastructure for education." },
  { title: "Industrial shed", category: "Industrial", image: "/projects/industrial-shed.jpg", detail: "Large-span industrial construction using a rapid structural system." },
  { title: "Mezzanine installation", category: "Specialist", image: "/projects/mezzanine.jpg", detail: "Space-efficient mezzanine flooring that unlocks usable vertical capacity." },
  { title: "Aerocon wall installation", category: "Specialist", image: "/projects/google-structure.webp", detail: "Aerocon wall-panel installation in progress at Deccan Valley." },
  { title: "Prefab accommodation unit", category: "Accommodation", image: "/projects/accommodation-unit.jpg", detail: "Long-form modular accommodation designed for dependable daily use." },
  { title: "Panelled industrial interior", category: "Industrial", image: "/projects/industrial-interior.jpg", detail: "Internal partitioning and wall systems integrated within an industrial shell." },
] as const;

const clients = ["NTPC", "Infosys", "Rainbow Hospitals", "Chettinad Cement", "IIT Hyderabad", "Hyderabad Metro Rail", "Osmania University", "NCC", "Kaleshwaram Project", "Celebrity Club"];

const navItems = ["Expertise", "Work", "Timeline", "About", "Contact"] as const;

const timelineItems: TimelineItem[] = [
  {
    year: "2008",
    client: "Hyderabad",
    title: "Sun Enterprises begins",
    copy: "A focused contracting practice starts with one promise: build practical spaces faster, without compromising the finish.",
    image: "/projects/site-office.jpg",
    imageAlt: "A finished modular site office by Sun Enterprises",
  },
  {
    year: "Over time",
    client: "Documented client portfolio",
    title: "The portfolio widens",
    copy: "The company record grows to include NTPC, Infosys, NCC and clients across technology, healthcare, cement, infrastructure and education.",
    image: "/projects/industrial-shed.jpg",
    imageAlt: "Large-span industrial shed completed by Sun Enterprises",
  },
  {
    year: "2020",
    client: "Musheerabad",
    title: "A compact prefab room, delivered",
    copy: "The owner archive records a completed 12 × 20 ft prefab room—small in footprint, complete in purpose.",
    image: "/projects/accommodation-unit.jpg",
    imageAlt: "Compact prefabricated accommodation unit",
  },
  {
    year: "2021",
    client: "Residential · Commercial",
    title: "Prefab moves up a level",
    copy: "A finished and painted prefab penthouse joins the public project archive, showing the system beyond temporary site use.",
    image: "/projects/gplus-one.jpg",
    imageAlt: "Two-level prefabricated building by Sun Enterprises",
  },
  {
    year: "2023—24",
    client: "Industry · Accommodation",
    title: "Bigger frames, broader use cases",
    copy: "Owner uploads document PEB frames, industrial envelopes, staff accommodation and wall-panel installations across active sites.",
    image: "/projects/google-structure.webp",
    imageAlt: "Steel structure and wall-panel installation in progress",
  },
  {
    year: "2025—26",
    client: "Education · PEB",
    title: "A portfolio built for scale",
    copy: "The current archive spans hostel blocks, schools, site offices, industrial facilities and specialist mezzanine work.",
    image: "/projects/iit-hostel.jpg",
    imageAlt: "Prefab hostel blocks delivered for IIT Hyderabad",
  },
  {
    year: "Today",
    client: "47 documented clients",
    title: "Still building forward",
    copy: "From one-room requirements to campus and industrial programmes, the same fast-track thinking continues across India.",
    image: "/projects/google-industrial.webp",
    imageAlt: "Large industrial prefabricated facility by Sun Enterprises",
  },
];

export default function Home() {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.35 });

  useEffect(() => {
    document.body.style.overflow = activeProject || mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeProject, mobileOpen]);

  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <main>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="site-header">
        <a href="#top" className="brand-link" aria-label="Sun Enterprises home"><SunLogo /></a>
        <NavigationMenu className="desktop-nav">
          <NavigationMenuList>
            {navItems.map((item) => (
              <NavigationMenuItem key={item}>
                <NavigationMenuLink href={`#${item.toLowerCase()}`}>{item}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <a className="nav-cta" href="tel:+919985501257"><span>Start a project</span><ArrowUpRight size={16} /></a>
        <button className="menu-button" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu /></button>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button>
            <SunLogo inverse />
            <nav>
              {navItems.map((item, index) => (
                <motion.a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileOpen(false)} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * 0.08 }}>
                  {item}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <div id="top" />
      <ScrollExpand src="/projects/google-industrial.webp" alt="Industrial prefabricated facility completed by Sun Enterprises" eyebrow="Hyderabad · Since 2008" title="We build at the speed of ambition.">
        <div className="hero-overlay">
          <p className="kicker"><span /> Fast-track prefab construction</p>
          <h2>Less waiting.<br /><em>More building.</em></h2>
          <p>End-to-end prefab structures, PEB sheds and dry construction—engineered in Hyderabad, delivered across India.</p>
          <div className="hero-actions">
            <a href="#work">Explore our work <ArrowDownRight size={18} /></a>
            <a href="tel:+919985501257">Call +91 99855 01257</a>
          </div>
        </div>
      </ScrollExpand>

      <section className="proof-strip" aria-label="Company highlights">
        <div><strong>18+</strong><span>Years of execution</span></div>
        <div><strong>47</strong><span>Prestigious clients listed</span></div>
        <div><strong>Pan-India</strong><span>Project capability</span></div>
        <div className="rating"><strong>4.9 <span>★★★★★</span></strong><span>Google rating · 16 reviews</span></div>
      </section>

      <section className="intro section-pad" id="expertise">
        <div className="section-label">What we do</div>
        <div className="intro-grid">
          <h2>Conventional construction takes time.<br /><span>We rethink the timeline.</span></h2>
          <div>
            <p>Sun Enterprises is a Hyderabad-based fast-track construction company specialising in ready-made wall-panel systems and prefabricated structures.</p>
            <p>From a site office that needs to work next month to a large accommodation campus, we bring planning, fabrication and installation together under one accountable team.</p>
          </div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="work-heading">
          <div>
            <div className="section-label light">Selected work</div>
            <h2>Proof, not promises.</h2>
          </div>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={filter === item ? "active" : ""}>{item}</button>)}
        </div>
        <motion.div className="project-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.button
                layout
                key={project.title}
                className={`project-card project-card--${index % 5}`}
                onClick={() => setActiveProject(project)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 760px) 100vw, 50vw" />
                <span className="project-card__shade" />
                <span className="project-card__meta"><small>{project.category}</small><strong>{project.title}</strong></span>
                <i><MoveUpRight size={18} /></i>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {activeProject && (
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={activeProject.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}>
            <motion.div className="project-modal__card" initial={{ y: 40, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: 0.98 }} onClick={(event) => event.stopPropagation()}>
              <button onClick={() => setActiveProject(null)} aria-label="Close project"><X /></button>
              <div className="project-modal__image"><Image src={activeProject.image} alt={activeProject.title} fill sizes="90vw" /></div>
              <div className="project-modal__copy"><span>{activeProject.category}</span><h3>{activeProject.title}</h3><p>{activeProject.detail}</p></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Timeline
        items={timelineItems}
        eyebrow="18 years of fast-track work"
        title="The work keeps moving."
        summary="Scroll through a public, source-led record—from the company’s Hyderabad beginnings to the projects documented today."
        sources={[
          { label: "Google Business archive", href: "https://share.google/pPXPwdyTvFfhKGnc5" },
          { label: "Justdial profile", href: "https://www.justdial.com/jdmart/Hyderabad/Sun-Enterprises-Near-Ambedkar-Statue-Ramanthapur/040PXX40-XX40-231230220249-W7H2_BZDET/catalogue" },
        ]}
      />

      <section className="method section-pad">
        <div className="section-label">How we deliver</div>
        <div className="method-grid">
          <div className="method-sticky">
            <p className="kicker"><span /> The fast-track method</p>
            <h2>From requirement to ready space.</h2>
            <p>One practical workflow, adapted to the realities of your site and schedule.</p>
          </div>
          <div className="steps">
            {[
              ["Understand", "We study the use case, site conditions, required capacity and delivery window."],
              ["Engineer", "The structural system, panels, services and finishes are planned as one buildable package."],
              ["Fabricate", "Components are prepared in parallel while the site gets ready, compressing the critical path."],
              ["Install", "Our crew assembles, finishes and hands over a dependable space with minimal wet work."],
            ].map(([title, copy]) => (
              <motion.article key={title} initial={{ x: 35, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, margin: "-100px" }}>
                <div><h3>{title}</h3><p>{copy}</p></div><Check size={18} />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-image"><Image src="/projects/aligarh-campus.jpg" alt="Educational campus prefab project by Sun Enterprises" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="about-copy">
          <div className="section-label light">Built on trust</div>
          <h2>Experienced enough for complexity. Personal enough to care.</h2>
          <p>Since 2008, our work has taken us from Hyderabad to industrial and institutional sites across India. The principle has stayed simple: understand the need, keep the commitment and build for real-world use.</p>
          <div className="values">
            <div><Clock3 /><span><strong>Faster delivery</strong>Dry construction cuts curing time and site disruption.</span></div>
            <div><ShieldCheck /><span><strong>Proven systems</strong>Trusted Aerocon HIL, Visaka and Intra panel solutions.</span></div>
            <div><Zap /><span><strong>Single-point execution</strong>Structure, panels, finishes and specialist works coordinated.</span></div>
          </div>
          <blockquote><Quote size={28} /><p>“Cost effective, punctual, experienced and dedicated work.”</p><cite>— Suresh Kumar, Google review</cite></blockquote>
        </div>
      </section>

      <section className="client-wall section-pad">
        <div className="section-label">Experience that travels</div>
        <div className="client-wall__head"><h2>Trusted on demanding sites.</h2><p>Our documented portfolio spans power, technology, healthcare, education, hospitality, infrastructure and manufacturing.</p></div>
        <div className="client-grid">
          {clients.map((client) => <div key={client}>{client}</div>)}
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <p className="kicker"><span /> Tell us what you need to build</p>
        <h2>Your timeline is already moving.<br /><em>Let’s move with it.</em></h2>
        <div className="contact-actions">
          <a href="tel:+919985501257"><Phone size={20} /><span><small>Call Sun Enterprises</small>+91 99855 01257</span><ArrowUpRight /></a>
          <a href="mailto:sunenterprises08@yahoo.com"><Mail size={20} /><span><small>Send your requirement</small>sunenterprises08@yahoo.com</span><ArrowUpRight /></a>
        </div>
        <a className="address" href="https://share.google/0BajiynjtuMNacIq2" target="_blank" rel="noreferrer"><MapPin size={18} /> Ramanthapur, Hyderabad, Telangana 500039 <MoveUpRight size={15} /></a>
      </section>

      <footer>
        <SunLogo inverse />
        <p>Fast-track prefab construction<br />from Hyderabad to sites across India.</p>
        <div><a href="#expertise">Expertise</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <small>© {new Date().getFullYear()} Sun Enterprises. Built around real work.</small>
      </footer>
    </main>
  );
}
