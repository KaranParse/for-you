
import PasswordScreen from "./components/PasswordScreen";
import Countdown from "./components/Countdown";
import { useState, useCallback } from "react";

import LoadingScreen from "./components/LoadingScreen";
import FloatingElements from "./components/FloatingElements";
import FloatingNav from "./components/FloatingNav";
import Welcome from "./components/Welcome";
import Surprise from "./components/Surprise";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [countdownComplete, setCountdownComplete] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [tickAudio, setTickAudio] = useState(null);

  const finishLoading = useCallback(() => {
    setLoading(false);
  }, []);

  const handleUnlock = () => {
    const audio = new Audio(
      `${import.meta.env.BASE_URL}sounds/tick.mp3`
    );

    audio.preload = "auto";
    audio.currentTime = 0;

    // Start sound directly from Unlock Access click
    audio.play().catch((error) => {
      console.log("Audio playback pending:", error);
    });

    setTickAudio(audio);
    setIsUnlocked(true);
  };

  if (loading) {
    return <LoadingScreen onComplete={finishLoading} />;
  }

  if (!isUnlocked) {
    return <PasswordScreen onUnlock={handleUnlock} />;
  }

  if (!countdownComplete) {
    return (
      <Countdown
        tickAudio={tickAudio}
        onComplete={() => {
          setCountdownComplete(true);
          setOpened(true);
        }}
      />
    );
  }

  return (
    <>
      <FloatingElements />

      {opened && <FloatingNav />}

      <main>
        <Welcome onOpen={() => setOpened(true)} />

        {opened && (
          <>
            <ScrollReveal>
              <Surprise />
            </ScrollReveal>

            <ScrollReveal>
              <Gallery />
            </ScrollReveal>

            <ScrollReveal>
              <Footer />
            </ScrollReveal>
          </>
        )}
      </main>
    </>
  );
}

export default App;
