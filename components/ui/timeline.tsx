"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

export type TimelineItem = {
  year: string;
  client: string;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
};

type TimelineSource = {
  label: string;
  href: string;
};

type TimelineProps = {
  eyebrow?: string;
  title?: string;
  summary?: string;
  items: TimelineItem[];
  sources?: TimelineSource[];
};

export default function Timeline({
  eyebrow = "The work, over time",
  title = "Built year by year.",
  summary = "A living archive of structures, sites and relationships.",
  items,
  sources = [],
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      setTravel(Math.max(track.scrollWidth - viewport.clientWidth, 0));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);

    return () => observer.disconnect();
  }, [items.length]);

  return (
    <section ref={sectionRef} id="timeline" className="journey" aria-labelledby="journey-title">
      <div className="journey__sticky">
        <header className="journey__header">
          <div>
            <p className="kicker"><span /> {eyebrow}</p>
            <h2 id="journey-title">{title}</h2>
          </div>
          <p>{summary}</p>
        </header>

        <div ref={viewportRef} className="journey__viewport">
          <motion.div
            ref={trackRef}
            className="journey__track"
            style={reduceMotion ? undefined : { x }}
          >
            {items.map((item) => (
              <article className="journey-card" key={`${item.year}-${item.title}`}>
                <div className="journey-card__image">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 760px) 82vw, 430px"
                  />
                </div>
                <div className="journey-card__copy">
                  <div className="journey-card__meta">
                    <strong>{item.year}</strong>
                    <span>{item.client}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}

            <aside className="journey-note">
              <span>Archive note</span>
              <h3>Real work. Honest dates.</h3>
              <p>
                Public-gallery years reflect when the owner uploaded the work,
                so a project may have been completed earlier.
              </p>
              {sources.length > 0 && (
                <div>
                  {sources.map((source) => (
                    <a key={source.href} href={source.href} target="_blank" rel="noreferrer">
                      {source.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </aside>
          </motion.div>
        </div>

        <div className="journey__footer" aria-hidden="true">
          <span>2008</span>
          <div><motion.i style={{ scaleX: scrollYProgress }} /></div>
          <span>Today</span>
        </div>
      </div>
    </section>
  );
}
