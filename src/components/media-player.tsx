"use client";

type MediaPlayerProps = {
  type: "audio" | "video";
  src: string;
  captions?: string;
};

export function MediaPlayer({ type, src, captions }: MediaPlayerProps) {
  if (!src) {
    return (
      <div className="grid min-h-24 place-items-center rounded-lg border border-[#ddd8cb] bg-[#1f2b25] px-5 text-center text-sm text-white">
        Media is not available yet.
      </div>
    );
  }

  if (type === "video") {
    return (
      <video controls preload="metadata" className="w-full rounded-lg bg-black" src={src}>
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
        Your browser does not support HTML5 video.
      </video>
    );
  }

  return (
    <audio controls preload="metadata" className="w-full" src={src}>
      Your browser does not support HTML5 audio.
    </audio>
  );
}
