import { useLayoutEffect, useRef } from 'react';

const VIDEO_URL = '/videos/2026-IT-year-end-report.mp4';
export const REPORT_VIDEO_POSTER = '/videos/2026-IT-year-end-report-poster.webp';

export function ReportVideo({ visible, active }: { visible: boolean; active: boolean }) {
  const playerRef = useRef<HTMLVideoElement & { webkitPresentationMode?: string }>(null);

  useLayoutEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const syncPlayback = () => {
      if (document.pictureInPictureElement === player || player.webkitPresentationMode === 'picture-in-picture') return;

      if (active && !document.hidden) {
        void player.play().catch(() => {
          // Native controls offer manual playback if the browser blocks autoplay.
        });
      } else {
        player.pause();
        if (!visible && player.currentTime > 0) player.currentTime = 0;
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    player.addEventListener('leavepictureinpicture', syncPlayback);
    player.addEventListener('webkitpresentationmodechanged', syncPlayback);
    return () => {
      document.removeEventListener('visibilitychange', syncPlayback);
      player.removeEventListener('leavepictureinpicture', syncPlayback);
      player.removeEventListener('webkitpresentationmodechanged', syncPlayback);
    };
  }, [active, visible]);

  return (
    <div className="r26-report-video" hidden={!visible} inert={!active}>
      <video ref={playerRef} src={VIDEO_URL} poster={REPORT_VIDEO_POSTER} preload="auto" controls loop playsInline
        aria-label="2026 IT Year-End Report video" />
    </div>
  );
}
