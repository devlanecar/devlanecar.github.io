import { useLayoutEffect, useRef } from 'react';

const VIDEO_URL = '/videos/2026-IT-year-end-report.mp4';

export function ReportVideo({ visible, active }: { visible: boolean; active: boolean }) {
  const playerRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const syncPlayback = () => {
      if (active && !document.hidden) {
        void player.play().catch(() => {
          // Native controls offer manual playback if the browser blocks autoplay.
        });
      } else {
        player.pause();
      }
    };

    syncPlayback();
    if (!visible && player.currentTime > 0) player.currentTime = 0;
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [active, visible]);

  return (
    <div className="r26-report-video" hidden={!visible} inert={!active}>
      <video ref={playerRef} src={VIDEO_URL} preload="auto" controls loop playsInline
        aria-label="2026 IT Year-End Report video" />
    </div>
  );
}
