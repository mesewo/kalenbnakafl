"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PublicMediaFigure from "@/components/PublicMediaFigure";
import type { MediaItem } from "@/lib/api";

export type HomeSliderItem = {
  id: number;
  media: MediaItem;
  caption: string;
  link: string;
};

export default function HomeSlider({
  slides,
  eyebrow,
  headline,
  intro,
}: {
  slides: HomeSliderItem[];
  eyebrow: string;
  headline: string;
  intro: string;
}) {
  const t = useTranslations("site");
  const home = useTranslations("home");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionPreferenceKnown, setMotionPreferenceKnown] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(preference.matches);
      setMotionPreferenceKnown(true);
    };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || paused || reducedMotion || !motionPreferenceKnown) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [motionPreferenceKnown, paused, reducedMotion, slides.length]);

  const current = slides[index];
  const move = (offset: number) => {
    setIndex((currentIndex) => (currentIndex + offset + slides.length) % slides.length);
    setPaused(true);
  };
  const displayedImage = current ? (
    <PublicMediaFigure
      media={current.media}
      caption={current.caption}
      priority={index === 0}
      className="home-slider-image"
    />
  ) : (
    <div className="home-hero-arch-fallback" aria-hidden="true" />
  );

  return (
    <section
      className="home-slider-section"
      aria-label={t("homeSlider")}
      aria-roledescription={slides.length > 0 ? t("carousel") : undefined}
    >
      <div
        className="container home-slider"
        tabIndex={slides.length > 0 ? 0 : undefined}
        onKeyDown={(event) => {
          if (slides.length < 2) return;
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
      >
        <div className="home-slider-copy">
          <span className="eyebrow site-block-text">{eyebrow}</span>
          <h1 className="display site-block-text">{headline}</h1>
          <p className="lede site-block-text">{intro}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/volunteer">
              {home("help")}
            </Link>
            <Link className="btn btn-outline" href="/events">
              {home("upcoming")}
            </Link>
          </div>
        </div>
        <div className="home-slider-stage">
          <div
            className="home-slider-content"
            aria-live={slides.length > 0 ? "polite" : "off"}
            aria-atomic="true"
          >
            {current && current.link ? (
              <Link href={current.link} className="home-slider-link">
                {displayedImage}
              </Link>
            ) : (
              displayedImage
            )}
            {current && (
              <p className="visually-hidden">
                {t("slidePosition", { current: index + 1, total: slides.length })}
              </p>
            )}
          </div>
          {slides.length > 1 && (
            <div className="home-slider-controls">
              <button type="button" className="btn btn-outline btn-small" onClick={() => move(-1)}>
                {t("previousSlide")}
              </button>
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={() => setPaused((value) => !value)}
                aria-pressed={paused || reducedMotion}
              >
                {reducedMotion ? t("motionPaused") : paused ? t("resumeSlides") : t("pauseSlides")}
              </button>
              <button type="button" className="btn btn-outline btn-small" onClick={() => move(1)}>
                {t("nextSlide")}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
