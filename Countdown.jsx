import { useEffect, useState, useRef } from "react";
import "./Countdown.css";

function Countdown({ onComplete, tickAudio }) {
  const tickSound = useRef(null);
  const birthdayTarget = useRef(
  new Date(2026, 11, 19, 0, 0, 0)
);

  const [time, setTime] = useState(calculateTime);
  const [particles, setParticles] = useState([]);
  const [shootingStars, setShootingStars] = useState([]);

  function calculateTime() {
    const now = new Date();
    // const birthday = new Date(2026, 11, 19, 0, 0, 0);
    // const difference = birthday.getTime() - now.getTime();

    const difference =
      birthdayTarget.current.getTime() - now.getTime();
    if (difference <= 0) return null;

    const totalSeconds = Math.floor(difference / 1000);

    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
  }

  const [stars] = useState(() =>
    Array.from({ length: 120 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
    }))
  );

  // Receive audio started by Unlock Access button
  useEffect(() => {
    tickSound.current = tickAudio;

    return () => {
      if (tickSound.current) {
        tickSound.current.pause();
        tickSound.current = null;
      }
    };
  }, [tickAudio]);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Clock ticking sound
  useEffect(() => {
    const audio = tickSound.current;
    if (!audio) return;

    const playTick = () => {
      audio.currentTime = 0;
      audio.play().catch(() => { });
    };

    // First tick is already started by Unlock Access.
    const soundTimer = setInterval(playTick, 1000);

    return () => clearInterval(soundTimer);
  }, [tickAudio]);

  // Birthday reached
  useEffect(() => {
    if (time === null) onComplete?.();
  }, [time, onComplete]);

  // Particles and shooting stars
  useEffect(() => {
    let particleId = 0;
    let shootingId = 0;

    const particleTimer = setInterval(() => {
      const id = particleId++;

      setParticles((old) => [
        ...old,
        {
          id,
          left: Math.random() * 100,
          size: 2 + Math.random() * 4,
          duration: 5 + Math.random() * 6,
        },
      ]);

      setTimeout(() => {
        setParticles((old) =>
          old.filter((item) => item.id !== id)
        );
      }, 12000);
    }, 300);

    const shootingTimer = setInterval(() => {
      const id = shootingId++;

      setShootingStars((old) => [
        ...old,
        {
          id,
          top: Math.random() * 50,
          left: 50 + Math.random() * 50,
        },
      ]);

      setTimeout(() => {
        setShootingStars((old) =>
          old.filter((item) => item.id !== id)
        );
      }, 2000);
    }, 3000);

    return () => {
      clearInterval(particleTimer);
      clearInterval(shootingTimer);
    };
  }, []);

  return (
    <section className="countdown-section">
      <div id="particles-container">
        {particles.map((particle) => (
          <div
            className="particle"
            key={particle.id}
            style={{
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
      </div>

      <div id="stars-container">
        {stars.map((star) => (
          <div
            className="star"
            key={star.id}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}

        {shootingStars.map((star) => (
          <div
            className="shooting-star"
            key={star.id}
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
            }}
          />
        ))}
      </div>

      <div className="blood-moon" />
      <div className="cosmic-eye" />

      <div className="container">
        <div className="countdown-heading">
          <div className="birthday-icon">
            🌸 ✨ 🌸
          </div>

          <h1>SOMETHING IS COMING...</h1>
          <p>Time reveals everything.</p>

          <div className="heading-decoration">
            ─────── ✨ ───────
          </div>
        </div>

        {time ? (
          <div className="countdown-frame">
            <div className="countdown-container">
              {Object.entries(time).map(([label, value]) => (
                <div className="col" key={label}>
                  <div className="countdown-box">
                    <h2>{String(value).padStart(2, "0")}</h2>
                    <span>{label.toUpperCase()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <h2>HAPPY BIRTHDAY! 🎂🎉</h2>
        )}
      </div>
    </section>
  );
}

export default Countdown;