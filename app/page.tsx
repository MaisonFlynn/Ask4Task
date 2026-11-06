import { SignupForm } from '@/components/signup-form';

export default function SignupPage() {
  return (
    <div className="relative w-full min-h-dvh">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        className="fixed inset-0 w-full h-full object-cover m-auto rounded-none"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="fixed inset-0 bg-black/40" />
      <div className="relative z-10 flex flex-col items-center justify-center-safe min-h-dvh text-center text-white pt-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
        <div className="w-full max-w-[37em]">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
