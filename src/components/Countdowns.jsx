import { useState, useEffect } from 'react';

// Hilfsfunktion: Berechnet Tage, Stunden, Minuten und Sekunden aus Millisekunden
function berechneZeitDifferenz(zielZeitMs) {
  const differenz = zielZeitMs - Date.now();


  return {
    abgelaufen: false,
    tage: Math.floor(differenz / (1000 * 60 * 60 * 24)),
    stunden: Math.floor((differenz / (1000 * 60 * 60)) % 24),
    minuten: Math.floor((differenz / 1000 / 60) % 60),
    sekunden: Math.floor((differenz / 1000) % 60),
  };
}

// Hilfsfunktion: Findet immer den kommenden Montag um 00:00:00 Uhr
function getNaechsterWochenstart() {
  const jetzt = new Date();
  const tagDerWoche = jetzt.getDay(); // 0 = Sonntag, 1 = Montag, ..., 6 = Samstag
  
  // Tage bis zum nächsten Montag berechnen (Sonntag -> +1 Tag, Montag -> +7 Tage)
  const tageBisMontag = tagDerWoche === 0 ? 1 : 8 - tagDerWoche;

  const naechsterMontag = new Date(
    jetzt.getFullYear(),
    jetzt.getMonth(),
    jetzt.getDate() + tageBisMontag,
    0, 0, 0, 0
  );

  return naechsterMontag.getTime();
}

// Hilfsfunktion für zweistellige Zahlen (z. B. "09")
const pad = (num) => String(num).padStart(2, '0');

export default function Countdowns() {
  // Zieldatum 1: 08.09.2026 um 00:00:00 Uhr
  const zielDatumFest = new Date('2026-09-08T00:00:00').getTime();

  const [festCountdown, setFestCountdown] = useState(() =>
    berechneZeitDifferenz(zielDatumFest)
  );
  const [wochenCountdown, setWochenCountdown] = useState(() =>
    berechneZeitDifferenz(getNaechsterWochenstart())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setFestCountdown(berechneZeitDifferenz(zielDatumFest));
      setWochenCountdown(berechneZeitDifferenz(getNaechsterWochenstart()));
    }, 1000);

    return () => clearInterval(timer);
  }, [zielDatumFest]);

  return (
    <div style={styles.wrapper}>
      {/* Countdown 1: Festes Datum */}
      <div style={styles.card}>
        <h3 style={styles.title}>Countdown bis 08.09.2026</h3>
        {festCountdown.abgelaufen ? (
          <div style={styles.abgelaufen}>Datum erreicht (08.09.2026)</div>
        ) : (
          <div style={styles.zeitAnzeige}>
            <span><strong>{festCountdown.tage}</strong> Tage</span>
            <span><strong>{pad(festCountdown.stunden)}</strong> Std</span>
            <span><strong>{pad(festCountdown.minuten)}</strong> Min</span>
            <span><strong>{pad(festCountdown.sekunden)}</strong> Sek</span>
          </div>
        )}
      </div>

      {/* Countdown 2: Wöchentlicher Reset */}
      <div style={styles.card}>
        <h3 style={styles.title}>Wochen-Countdown (bis Montag 00:00)</h3>
        <div style={styles.zeitAnzeige}>
          <span><strong>{wochenCountdown.tage}</strong> Tage</span>
          <span><strong>{pad(wochenCountdown.stunden)}</strong> Std</span>
          <span><strong>{pad(wochenCountdown.minuten)}</strong> Min</span>
          <span><strong>{pad(wochenCountdown.sekunden)}</strong> Sek</span>
        </div>
      </div>
    </div>
  );
}

// Inline-Styles für schnelle Integration
const styles = {
  wrapper: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    fontFamily: 'sans-serif',
    margin: '20px 0',
  },
  card: {
    flex: '1 1 300px',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    padding: '16px 20px',
    textAlign: 'center',
  },
  title: {
    margin: '0 0 12px 0',
    fontSize: '1rem',
    color: '#495057',
  },
  zeitAnzeige: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    fontSize: '1.2rem',
    color: '#212529',
  },
  abgelaufen: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#198754',
  },
};
