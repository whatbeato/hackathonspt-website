import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-foreground">
      <div className="flex-1 flex flex-col justify-center items-start px-4 md:px-24" style={{ minHeight: '100vh' }}>
        <div className="w-full max-w-2xl mx-auto">
          <header className="mb-8 text-left w-full">
            <h1 className="text-4xl md:text-6xl font-fraunces font-bold mb-4">hackathons.pt</h1>
            <p className="text-lg md:text-2xl font-fraunces max-w-2xl">
              we organize hackathons in Portugal and help fund teen-made STEM projects.
            </p>
          </header>
          <nav className="flex flex-col sm:flex-row gap-4 mb-12 w-full">
            <a
              href="https://hcb.hackclub.com/donations/start/hackathons"
              className="px-8 py-3 rounded-full bg-foreground text-background font-fraunces text-lg font-semibold shadow hover:bg-[#383838] dark:hover:bg-[#ccc] hover:text-black transition-colors w-fit"
            >
              donate
            </a>
            <a
              href="https://hcb.hackclub.com/hackathons"
              className="px-8 py-3 rounded-full border border-foreground font-fraunces text-lg font-semibold bg-transparent text-foreground hover:bg-foreground hover:text-background transition-colors w-fit"
            >
              view our transparent finances
            </a>
          </nav>
          <footer className="mt-auto py-4 text-left text-xs text-foreground/60 font-fraunces w-full">
            &copy; {new Date().getFullYear()} hackathons.pt, a 501(c)(3) fiscally sponsored non-profit.
          </footer>
        </div>
      </div>
      <div className="hidden md:flex items-center justify-center relative" style={{ width: 'min(60vw, 800px)', minHeight: '100vh' }}>
        <div className="relative w-full h-full" style={{ aspectRatio: '1/1', maxWidth: 800, maxHeight: '100vh' }}>
          <Image
            src="/imgs/hackathon.jpg"
            alt="Hackathon in Portugal"
            fill
            className="object-cover object-center shadow-lg"
            priority
          />
        </div>
      </div>
    </div>
  );
}
