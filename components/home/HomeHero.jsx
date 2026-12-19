"use client";

import Image from "@/components/media/OptimizedImage";
import { useEffect, useState } from "react";
import { Film, Tv, Newspaper, Gamepad2 } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { heroArtwork } from "@/data/hero";

const media = [
  { name: "television", icon: Tv },
  { name: "film", icon: Film },
  { name: "journalism", icon: Newspaper },
  { name: "games", icon: Gamepad2 },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      setActive(media.length);
      return;
    }
    if (active >= media.length) return;
    const timer = window.setTimeout(() => setActive((index) => index + 1), 2600);
    return () => {
      window.clearTimeout(timer);
    };
  }, [active]);
  const MediaIcon = media[active]?.icon;
  return (
    <section className="city-hero" aria-labelledby="hero-heading">
      <Image
        src={heroArtwork.image}
        alt={heroArtwork.alt}
        fill
        priority
        quality={90}
        sizes="100vw"
        className="city-hero-image"
        style={{ objectPosition: heroArtwork.position }}
      />
      <div className="city-hero-shade" aria-hidden="true" />
      <div className="city-hero-content">
        <h1 id="hero-heading">
          <span>Stories that</span>
          <span>
            <em>move</em> a <span className="hero-continent">continent.</span>
          </span>
        </h1>
        <div className="city-hero-description">
          <p>Bringing African stories to life across</p>
          <div className="hero-media-line">
            <span className="sr-only"> television, film, journalism and games.</span>
            {active < media.length ? (
              <span className="hero-media-word" key={active} aria-hidden="true">
                <MediaIcon size={22} strokeWidth={1.6} />
                {media[active].name}
              </span>
            ) : (
              <span className="hero-media-finish" aria-hidden="true">
                {media.map(({ name, icon: Icon }) => <span key={name}><Icon size={20} strokeWidth={1.6} />{name}</span>)}
              </span>
            )}
          </div>
        </div>
        <div className="city-hero-actions">
          <Button asChild size="lg">
            <a href="#businesses">
              Explore our Universe
              <span className="city-hero-cta-icon">
                <FiArrowUpRight size={20} aria-hidden="true" />
              </span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
