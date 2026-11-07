'use client';

import { SignupForm } from '@/components/signup-form';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Pause, Play } from 'lucide-react';

export default function SignupPage() {
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/bg-video-poster.jpg"
        className="fixed inset-0 size-full object-cover m-0 rounded-none"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="fixed inset-0 bg-black/60"></div>
      <div className="absolute inset-0 z-10 overflow-y-auto">
        <div className="relative flex min-h-full flex-col items-center p-4 text-center text-white">
          <div className="flex w-full flex-1 items-center justify-center">
            <div className="w-full max-w-[37em]">
              <SignupForm />
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label={playing ? 'Pause' : 'Play'}
            className="absolute bottom-4 right-4 z-20 hidden size-[3rem] cursor-pointer rounded-full md:inline-flex [@media(min-height:700px)]:inline-flex"
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;

              if (playing) {
                video.pause();
              } else {
                video.play();
              }

              setPlaying((prev) => !prev);
            }}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        </div>
      </div>
    </div>
  );
}
