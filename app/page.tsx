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

      <div className="fixed inset-0 bg-black/40"></div>
      <div className="absolute inset-0 z-10 overflow-y-auto">
        <div className="flex min-h-full flex-col items-center justify-center space-y-6 p-4 text-center text-white">
          <div className="w-full max-w-[37em]">
            <SignupForm />
            <Button
              variant="outline"
              size="icon"
              className="rounded-full absolute bottom-4 right-4 size-[3rem] cursor-pointer"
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
    </div>
  );
}
