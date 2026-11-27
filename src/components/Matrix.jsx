import { useState, useEffect, useRef } from 'react';
import './matrix.css';

const CHARS = 'アァカサタナハマヤャラワガザダバパ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ART = `
                              ⢀  
                ⣴⣿⣀⣀⣤⣴⡞⠀⠀⣀⣴⣿  
               ⣸⣿⠿⣿⣿⢿⣿⣷⣶⣿⣿⣿⡟⠀
               ⣿⡏⠀⠈⠁⠘⠿⠟⠛⢉⣽⣿⠃  
              ⣠⡘⠃⠀⠀⠀⠀⠀⠀⢰⣿⣿⣋⣀⡄ 
            ⣠⣾⣿⣿⣦⠀⠀⠀⠀⠀⣀⣬⣿⣿⡿⠋  
            ⣿⣿⣿⣿⣿⣷⣄⠀⣀⣀⣻⣿⣏⣉    
         ⢀⣴⣦⡙⢿⣿⣿⣿⣿⣿⡷⠈⠙⠛⠛⠋⠁   
       ⢀⣴⣿⣿⣿⣿⣄⠙⢿⠿⠛⠁           
      ⣠⣿⣿⣿⣿⣿⡿⠛⠁                
    ⢠⣾⣿⣿⣿⣿⠟⠁                  
  ⢀⣴⣿⣿⣿⠿⠋                     
 ⠠⣿⣿⠟⠋⠁                        
⠀⠉⠁                            

Nero's Torch LatentSpace AMethodForMadness     
`;

const AUDIO_CMDS = {
  cake: 'audio/stillAlive.mp3',
  'no cake': 'audio/noCake.mp3',
  loriot: 'audio/Vogelspinne.mp3',
  pirol: 'audio/duGuter.mp3',
  superman: 'audio/MidNM.mp3',
};

const TEXT_CMDS = {
  help: `\nAVAILABLE COMMANDS\n------------------\nhelp, clear, whoami, stop, silvio, vlissy, cake, no cake, david, superman, loriot, pirol, phase, countdown\n`,
  silvio: "\nTry 'vlissy'\n",
  vlissy: "\nYou've uncovered my secret identity. Congratulations!\n",
  whoami: '\nOPERATOR: Smarti\nCLEARANCE: ██████████\nIDENTITY: 0x8M9C99S\n',
};

export default function MatrixTerminal() {
  const [started, setStarted] = useState(false);
  const [enterText, setEnterText] = useState('Start?');
  const [header, setHeader] = useState({ title: '', status: '', glitch: false });
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');

  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const screenRef = useRef(null);
  const audioRef = useRef(null);

  const print = (text) => setLines((p) => [...p, { id: Math.random(), text }]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let drops = [];

    const resize = () => {
      const { width, height } = wrapperRef.current.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
      drops = Array(Math.max(1, Math.floor(width / 16))).fill(1);
    };
    resize();

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff41';
      ctx.font = '16px monospace';
      drops.forEach((y, i) => {
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * 16, y * 16);
        drops[i] = y * 16 > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
      });
    }, 35);

    window.addEventListener('resize', resize);
    return () => { clearInterval(interval); window.removeEventListener('resize', resize); };
  }, []);

  useEffect(() => {
    const audio = audioRef.current; // Ref-Wert für den Cleanup sichern
    const t1 = setTimeout(() => setEnterText('(You need to click.)'), 4000);
    const t2 = setTimeout(() => setEnterText('Clicky clicky'), 7000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      audio?.pause();
    };
  }, []);

  useEffect(() => {
    if (screenRef.current) screenRef.current.scrollTop = screenRef.current.scrollHeight;
  }, [lines]);

  const playAudio = (src) => {
    if (!audioRef.current) return;
    // Entfernt einen eventuellen führenden Schrägstrich und setzt BASE_URL davor
    const cleanSrc = src.replace(/^\//, '');
    audioRef.current.src = `${import.meta.env.BASE_URL}${cleanSrc}`;
    audioRef.current.play().catch(() => {});
  };

  const handleStart = () => {
    setStarted(true);
    playAudio('audio/Portal OST - Radio Loop.mp3');
    print('Please stand by ...\nPlaying audio ...');

    setTimeout(() => {
      let w = 0;
      const boot = setInterval(() => {
        if (++w > 100) {
          clearInterval(boot);
          setLines([{ id: 1, text: ART }]);
          setHeader({ title: 'ALL YOUR SITE ARE BELONG TO US NOW!', status: '● ONLINE', glitch: true });
          setTimeout(() => setLines([{ id: 2, text: 'ACCESS GRANTED.\n\nWelcome, 8M9C99S_27.\n\nType "help" for available commands.\n' }]), 3000);
        } else {
          setHeader({ title: '█'.repeat(Math.floor(w / 5)), status: `${w} %`, glitch: false });
        }
      }, 100);
    }, 2000);
  };

  const runCommand = (raw) => {
    const cmd = raw.toLowerCase();
    if (cmd === 'clear') return setLines([]);
    if (cmd === 'stop') { audioRef.current?.pause(); return print('\nStopping audio ...\n'); }
    if (TEXT_CMDS[cmd]) return print(TEXT_CMDS[cmd]);

    if (AUDIO_CMDS[cmd]) {
      playAudio(AUDIO_CMDS[cmd]);
      if (cmd.includes('cake')) {
        const win = window.open('', '_blank', 'width=1000,height=800');
        if (win) setTimeout(() => win.close(), 2000);
      }
      return print('stop    - stop audio\n');
    }

    if (cmd === 'david') {
      const win = window.open('https://youtube.com', '_blank', 'width=1000,height=1000');
      if (win) setTimeout(() => win.close(), 2000);
      return print('stop    - stop audio\n');
    }

    if (cmd === 'phase' || cmd === 'countdown') {
      const dist = new Date('Sep 8, 2026 7:59:59').getTime() - Date.now();
      const d = Math.floor(dist / 86400000);
      const h = Math.floor((dist % 86400000) / 3600000);
      const m = Math.floor((dist % 3600000) / 60000);
      const s = Math.floor((dist % 60000) / 1000);
      const weeks = Number(localStorage.getItem('Weeks')) || 0;
      const out = cmd === 'phase'
        ? `\nPhase ${6 - weeks} of 6\n\n${d - (weeks - 1) * 7}d ${h}h ${m}m ${s}s\n`
        : `\n${d}d ${h}h ${m}m ${s}s\n`;
      return print(out);
    }

    print(`\nCOMMAND NOT FOUND: ${raw}\nType "help" for available commands.\n`);
  };

  return (
    <div className="matrix-wrapper" ref={wrapperRef}>
      <audio ref={audioRef} onEnded={() => playAudio('audio/Portal OST - Radio Loop.mp3')} />
      <canvas ref={canvasRef} className="matrix-canvas" />
      <div className="matrix-overlay" />
      <div className="matrix-terminal">
        <div className="matrix-header">
          <span className={header.glitch ? 'matrix-glitch' : ''}>{header.title}</span>
          <span className="matrix-status">{header.status}</span>
        </div>
        {!started && <button className="matrix-enter" onClick={handleStart}>{enterText}</button>}
        <div className="matrix-screen" ref={screenRef}>
          {lines.map((l) => <div key={l.id} className="matrix-line">{l.text}</div>)}
        </div>
        <div className="matrix-input-area">
          <span className="matrix-prompt">8M9C99S_27@sufferwell:~$</span>
          <input
            className="matrix-command"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && input.trim()) {
                print(`8M9C99S_27@sufferwell:~$ ${input.trim()}`);
                runCommand(input.trim());
                setInput('');
              }
            }}
            autoFocus={started}
          />
        </div>
      </div>
    </div>
  );
}
