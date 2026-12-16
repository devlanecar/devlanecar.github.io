import { useEffect, useRef } from 'react';
import { Download } from 'lucide-react';

const VIDEO_FILENAME = '2026-IT-year-end-report.mp4';
const VIDEO_URL = `/videos/${VIDEO_FILENAME}`;

export function ReportVideo({ visible, active }: { visible: boolean; active: boolean }) {
  const playerRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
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
      <video ref={playerRef} src={VIDEO_URL} preload="auto" controls loop muted playsInline
        controlsList="nodownload" aria-label="2026 IT Year-End Report video" />
      <a className="r26-btn r26-video-download" href={VIDEO_URL} download={VIDEO_FILENAME}>
        <Download size={17} aria-hidden="true" /> Download video
      </a>
    </div>
  );
}
