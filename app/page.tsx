import { SignupForm } from '@/components/signup-form';

export default function SignupPage() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/bg-video-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover m-auto rounded-none"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white space-y-6 px-4">
        <div className="w-full max-w-[37em]">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
