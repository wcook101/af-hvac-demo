"use client";

import { useCallback, useRef, useState } from "react";

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
};

function markInlineMuted(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");
  video.setAttribute("x5-playsinline", "true");
  video.setAttribute("x5-video-player-type", "h5-page");
  video.setAttribute("x5-video-player-fullscreen", "false");
  video.setAttribute("fetchpriority", "low");
  video.disablePictureInPicture = true;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function constrainedNetwork() {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (!connection) return false;
  if (connection.saveData) return true;
  return connection.effectiveType === "slow-2g" || connection.effectiveType === "2g";
}

export function HeroLoop() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showVideo, setShowVideo] = useState(true);

  const bindVideo = useCallback((node: HTMLVideoElement | null) => {
    const previous = videoRef.current;
    if (previous && previous !== node) {
      previous.dispatchEvent(new Event("hero-loop-release"));
    }
    videoRef.current = node;
    if (!node) return;

    markInlineMuted(node);
    node.dataset.motion = prefersReducedMotion() ? "reduce" : "no-preference";
    if (prefersReducedMotion() || constrainedNetwork()) {
      node.autoplay = false;
      node.removeAttribute("autoplay");
      node.pause();
      queueMicrotask(() => setShowVideo(false));
      return;
    }

    // Only request video after checking motion and network preferences.
    if (!node.hasAttribute("src")) {
      // Reuse the responsive image already selected by the browser as the video poster.
      const still = node.previousElementSibling;
      if (still instanceof HTMLImageElement && still.currentSrc) node.poster = still.currentSrc;
      node.src = window.matchMedia("(max-width: 767px)").matches
        ? "/videos/hero-mobile-v2.mp4"
        : "/videos/hero-desktop-v2.mp4";
    }

    let cancelled = false;
    let resumes = 0;

    const showStillImage = () => {
      if (cancelled) return;
      queueMicrotask(() => setShowVideo(false));
    };

    const start = () => {
      if (cancelled) return;
      markInlineMuted(node);
      const pending = node.play();
      if (pending === undefined) return;
      pending.catch((error: unknown) => {
        const name = error instanceof DOMException || error instanceof Error ? error.name : "";
        if (name === "AbortError" || cancelled) return;
        showStillImage();
      });
    };

    const resumeLoop = () => {
      if (cancelled || resumes > 4 || !node.paused) return;
      const duration = node.duration;
      const nearEdge =
        node.currentTime < 0.75 ||
        (Number.isFinite(duration) && duration > 0 && node.currentTime > duration - 0.75);
      if (!nearEdge) return;
      resumes += 1;
      node.dataset.resumes = String(resumes);
      start();
    };

    const release = () => {
      cancelled = true;
    };

    node.addEventListener("pause", resumeLoop);
    node.addEventListener("hero-loop-release", release);
    start();
  }, []);

  if (!showVideo) return null;

  return (
    <video
      ref={bindVideo}
      className="hero-loop-video pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      autoPlay
      muted
      loop
      playsInline
      webkit-playsinline="true"
      preload="none"
      width={1920}
      height={1080}
      disablePictureInPicture
      controls={false}
      aria-hidden="true"
      data-hero-loop="true"
      onError={(event) => {
        const mediaError = event.currentTarget.error;
        if (!mediaError || mediaError.code === 1) return;
        setShowVideo(false);
      }}
    />
  );
}
