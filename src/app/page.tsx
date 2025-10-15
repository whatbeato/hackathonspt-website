import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-foreground">
      <div className="flex-1 flex flex-col justify-center items-start px-4 md:px-24" style={{ minHeight: '100vh' }}>
        <div className="w-full max-w-2xl mx-auto">
          {/* Banner inside the content column, above the main text */}
          <div className="flex justify-center w-full mb-8">
            <div className="bg-white text-black rounded-xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-4 mt-8 w-full">
              <div className="flex-1 flex flex-col items-center md:items-start">
                <span className="font-fraunces text-lg md:text-xl font-bold text-center md:text-left">Daydream Lisbon is here!</span>
                <span className="font-fraunces text-xs md:text-sm text-gray-700 mt-1 text-center md:text-left">
                  Join us on the biggest game jam in the world for highschoolers! 
                </span>
              </div>
              <a
                href="https://daydream.hackclub.com"
                className="mt-2 md:mt-0 px-6 py-2 bg-black text-white font-fraunces font-semibold rounded-full shadow hover:bg-gray-900 transition-colors whitespace-nowrap"
              >
                discover more
              </a>
            </div>
          </div>
          <header className="mb-8 text-left w-full">
            <h1 className="text-4xl md:text-6xl font-fraunces font-bold mb-4">hackathons.pt</h1>
            <p className="text-lg md:text-2xl font-fraunces max-w-2xl">
              we organize hackathons in Portugal and help fund teen-made STEM projects.
            </p>
          </header>
          <nav className="flex flex-col sm:flex-row gap-4 mb-12 w-full">
            <a
              href="https://hcb.hackclub.com/donations/start/hackathons" // Replace with actual current hackathon link
              className="px-8 py-3 rounded-full bg-foreground text-background font-fraunces text-lg font-semibold shadow hover:bg-[#383838] dark:hover:bg-[#ccc] hover:text-black transition-colors w-fit"
            >
              donate
            </a>
            <a
              href="https://hcb.hackclub.com/hackathons" // Replace with actual previous hackathon link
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
