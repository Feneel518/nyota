"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useUiLanguage } from "@/components/owner-language";
import { playMusic } from "@/features/invitations/music";
import type { InvitationContent } from "@/lib/content";
import { musicLabels } from "@/lib/music";

export function MusicPreview({ track }: { track: InvitationContent["music"] }) {
  const { t } = useUiLanguage();
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const generation = useRef(0);
  useEffect(() => {
    const halt = () => {
      generation.current++;
      stop.current?.();
      stop.current = null;
      setPlaying(false);
    };
    const hidden = () => {
      if (document.hidden) halt();
    };
    document.addEventListener("visibilitychange", hidden);
    return () => {
      halt();
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [track]);
  if (track === "none") return null;
  return (
    <div className="music-preview">
      <p>
        {typeof track === "object" ? track.name : t(musicLabels[track].mood)}
      </p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-pressed={playing}
        onClick={async () => {
          if (playing) {
            generation.current++;
            stop.current?.();
            stop.current = null;
            setPlaying(false);
            return;
          }
          const current = ++generation.current;
          setPlaying(true);
          try {
            const cleanup = await playMusic(track);
            if (current !== generation.current) cleanup();
            else stop.current = cleanup;
          } catch {
            if (current === generation.current) {
              setPlaying(false);
              toast.error(t("Music could not play. Please try again."));
            }
          }
        }}
      >
        {playing ? (
          <Square data-icon="inline-start" />
        ) : (
          <Play data-icon="inline-start" />
        )}
        {playing ? t("Stop preview") : t("Preview music")}
      </Button>
    </div>
  );
}
