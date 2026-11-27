import { useState, useEffect, useRef } from 'react';
import './NewBeginnings.css';

// Eigene Typewriter-Komponente: Wird über "key={text}" automatisch sauber zurückgesetzt
function TypewriterText({ text, startDelay = 1200 }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    let timeoutId;

    const typeNextChar = () => {
      if (currentIndex < text.length) {
        const nextChar = text[currentIndex];
        currentIndex++;
        setDisplayedText(text.slice(0, currentIndex));

        let delay = 55 + Math.random() * 45;
        if (nextChar === '?' || nextChar === '.') delay = 450;
        if (nextChar === '\n') delay = 300;

        timeoutId = setTimeout(typeNextChar, delay);
      } else {
        setIsTyping(false);
      }
    };

    timeoutId = setTimeout(typeNextChar, startDelay);

    return () => clearTimeout(timeoutId);
  }, [text, startDelay]);

  return (
    <>
      <span>{displayedText}</span>
      <span className={`nb-cursor ${!isTyping ? 'nb-cursor-idle' : ''}`}>|</span>
    </>
  );
}

export default function NewBeginnings() {
  const [countdownHtml, setCountdownHtml] = useState({ phase: '', time: '' });
  const [targetText, setTargetText] = useState('Do you like waiting?');
  const [extraLines, setExtraLines] = useState([]);

  const [buttonText, setButtonText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [clicks, setClicks] = useState(0);

  const audioRef = useRef(null);
  const timersRef = useRef([]);

  const addTimer = (id) => {
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    // 1. Ref-Array in eine lokale Variable kopieren (behebt die ESLint-Warnung)
    const timers = timersRef.current;
    const audio = audioRef.current;

    const updateCountdown = () => {
      const countdownDate = new Date('Sep 8, 2026 7:59:59').getTime();
      const distance = countdownDate - Date.now();

      const weeks = Number(localStorage.getItem('Weeks')) || 0;
      const days = Math.floor(distance / 86400000);
      const hours = Math.floor((distance % 86400000) / 3600000);
      const minutes = Math.floor((distance % 3600000) / 60000);
      const seconds = Math.floor((distance % 60000) / 1000);

      setCountdownHtml({
        phase: `Phase ${6 - weeks} of 6`,
        time: `Time left: ${days}d ${hours}h ${minutes}m ${seconds}s `,
      });
    };

    const initTimer = addTimer(setTimeout(updateCountdown, 0));
    const interval = setInterval(updateCountdown, 1000);

    addTimer(
      setTimeout(() => {
        setShowButton(true);
        setButtonText('NO?');
      }, 7000)
    );

    // 2. Lokale Variablen im Cleanup verwenden
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
      timers.forEach(clearTimeout);
      audio?.pause();
    };
  }, []);


  const handleButtonClick = () => {
    const nextClicks = clicks + 1;
    setClicks(nextClicks);

    if (nextClicks === 1) {
      setTargetText('Are you sure?');
      setShowButton(false);

      addTimer(
        setTimeout(() => {
          setShowButton(true);
          setButtonText('Stop the waiting!');
        }, 4000)
      );
    } else if (nextClicks === 2) {
      setTargetText('This will reset\n\nyour waiting period.');
      setShowButton(false);

      addTimer(
        setTimeout(() => {
          setShowButton(true);
          setButtonText("For fuck's sake!");
        }, 5500)
      );
    } else {
      setExtraLines((prev) => [...prev, '5 more hours']);
      setButtonText("For fuck's sake!");

      if (audioRef.current) {
        audioRef.current.muted = false;
        audioRef.current.src = `${import.meta.env.BASE_URL}audio/Jeopardy.mp3`;
        audioRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <div className="nb-page-wrapper">
      <div className="nb-countdown">
        {countdownHtml.phase}
        <br />
        {countdownHtml.time}
      </div>

      <div className="nb-container">
        <div className="nb-text-block">
          {/* Durch key={targetText} startet der Typewriter bei neuem Text sauber von vorn */}
          <TypewriterText key={targetText} text={targetText} />

          {extraLines.map((line, i) => (
            <div key={i} className="nb-extra-line">
              {line}
            </div>
          ))}
        </div>

        {showButton && (
          <button className="nb-unmute-btn" onClick={handleButtonClick}>
            {buttonText}
          </button>
        )}

        <audio ref={audioRef}>
          <source src={`${import.meta.env.BASE_URL}audio/Jeopardy.mp3`} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>
    </div>
  );
}
