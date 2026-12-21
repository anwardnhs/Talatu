"use client";

import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function HomeBrandFilm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" size="lg" className="hero-film-trigger">
          Watch brand film
          <span className="city-hero-cta-icon">
            <Play size={20} aria-hidden="true" />
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="brand-film-dialog">
        <DialogTitle>Talatu brand film</DialogTitle>
        <DialogDescription className="sr-only">
          Watch the Talatu brand film using the playback controls.
        </DialogDescription>
        <video
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label="Talatu brand film"
          src="/videos/talatu-brand-film.mp4"
        >
          Your browser does not support video playback.
        </video>
      </DialogContent>
    </Dialog>
  );
}
