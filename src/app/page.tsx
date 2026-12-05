import Image from "next/image";

export default function Home() {
  return (
    <main className="home">
      <header className="top-rail">
        <nav className="navigation" aria-label="Main navigation">
          <button type="button"><span>About</span></button>
          <button type="button"><span>Services</span></button>
          <button type="button"><span>Work</span><sup>(8)</sup></button>
          <button type="button"><span>Playground</span></button>
        </nav>
        <Image className="logo" src="/assets/logo.svg" width={40} height={27} alt="AtlasLabs" />
        <button className="contact" type="button">
          Say hi!
          <Image src="/assets/arrow.svg" width={24} height={24} alt="" />
        </button>
      </header>

      <div className="hero" />

      <footer className="bottom-rail">
        <div className="scroll">
          <Image src="/assets/scroll.svg" width={20} height={20} alt="" />
          <span>{"[   scroll   ]"}</span>
        </div>
        <div className="location">
          <Image src="/assets/globe.svg" width={20} height={20} alt="" />
          <span>{"[   52°24′30″N — 16°56′03″E   ]"}</span>
        </div>
      </footer>
    </main>
  );
}
