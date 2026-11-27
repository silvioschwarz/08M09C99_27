import { useState } from 'react';
import PixelatedImage from './components/PixelatedImage';
import Countdowns from './components/Countdowns';
import MatrixTerminal from './components/Matrix';
import NewBeginnings from './components/NewBeginnings';
import BirthdayFinale from './components/BirthdayFinale';

export default function App() {
  const [aktiveSeite, setAktiveSeite] = useState('bilder');
  const [grobheit, setGrobheit] = useState(12);
const baseUrl = import.meta.env.BASE_URL;
  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', margin: 0 }}>
      {/* 1. Obere Leiste mit Dropdown-Auswahl */}
      <header style={styles.header}>
        <strong>08M09C99S_27</strong>

        <div style={styles.control}>
          <label htmlFor="seiten-wahl">Seite wählen:</label>
          <select
            id="seiten-wahl"
            value={aktiveSeite}
            onChange={(e) => setAktiveSeite(e.target.value)}
            style={styles.select}
          >
            <option value="bilder">Verpixelte Bilder</option>
            <option value="terminal">Matrix Terminal</option>
            <option value="newBeginnings">New Beginnings ...</option>
            <option value="finale">Happy Birthday (Finale)</option>
          </select>
        </div>
      </header>

      <main style={styles.main}>
        {/* 2. Countdowns: Bleiben IMMER sichtbar, egal welche Seite gewählt ist */}
        <section style={{ marginBottom: '32px' }}>
          <Countdowns />
        </section>

        <hr style={styles.divider} />

        {/* 3. Wechselnder Hauptbereich je nach Dropdown-Wert */}
        {aktiveSeite === 'bilder' && (
          <div>
            <h2>Bild-Verpixelung</h2>
            <div style={styles.sliderBox}>
              <label htmlFor="grobheit-slider" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Grobheit (Pixelgröße): {grobheit}px
              </label>
              <input
                id="grobheit-slider"
                type="range"
                min="1"
                max="50"
                value={grobheit}
                onChange={(e) => setGrobheit(Number(e.target.value))}
                style={{ width: '100%', cursor: 'pointer' }}
              />
            </div>

            <div style={styles.bilderGrid}>
              <div style={styles.bildCard}>
                <PixelatedImage
                  src={`${baseUrl}img/Bird.jpg`}
                  alt="Bild 1"
                  grobheit={grobheit}
                  width={420}
                />
              </div>
              <div style={styles.bildCard}>
                <PixelatedImage
                  src={`${baseUrl}img/Finger.jpg`}
                  alt="Bild 2"
                  grobheit={grobheit}
                  width={420}
                />
              </div>
            </div>
          </div>
        )}

        {aktiveSeite === 'terminal' && <MatrixTerminal />}
        {aktiveSeite === 'newBeginnings' && <NewBeginnings />}
        {aktiveSeite === 'finale' && <BirthdayFinale />}
      </main>
    </div>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 24px',
    backgroundColor: '#212529',
    color: '#ffffff',
  },
  control: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  select: {
    padding: '6px 12px',
    fontSize: '0.95rem',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
  },
  main: {
    maxWidth: '940px',
    margin: '24px auto',
    padding: '0 20px',
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #dee2e6',
    marginBottom: '28px',
  },
  sliderBox: {
    marginBottom: '24px',
    backgroundColor: '#f8f9fa',
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid #dee2e6',
  },
  bilderGrid: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
  },
  bildCard: {
    flex: '1 1 300px',
  },
};
