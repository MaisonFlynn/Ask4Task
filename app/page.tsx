import { SignupForm } from '@/components/signup-form';

export default function SignupPage() {
  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <video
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
          </div>
        </div>
      </div>
    </div>
  );
}
