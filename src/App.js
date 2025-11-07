import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import playIcon from './images/play.png';
import dropdownIcon from './images/dropdown.png';

function App() {
  const [text, setText] = useState('');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const speechRef = useRef(null);

  useEffect(() => {
    speechRef.current = new SpeechSynthesisUtterance();
    speechRef.current.onstart = () => {
      setIsPlaying(true);
    };
    
    speechRef.current.onend = () => {
      setIsPlaying(false);
    };
    
    speechRef.current.onerror = () => {
      setIsPlaying(false);
    };
    
  
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      

      const sortedVoices = [...availableVoices].sort((a, b) => {
        const aIsHindi = a.lang.toLowerCase().includes('hi') || a.name.toLowerCase().includes('hindi');
        const bIsHindi = b.lang.toLowerCase().includes('hi') || b.name.toLowerCase().includes('hindi');
        
        if (aIsHindi && !bIsHindi) return -1;
        if (!aIsHindi && bIsHindi) return 1;
        return a.name.localeCompare(b.name);
      });
      
      setVoices(sortedVoices);
      if (sortedVoices.length > 0) {
 
        const hindiVoice = sortedVoices.find(voice => 
          voice.lang.toLowerCase().includes('hi') || voice.name.toLowerCase().includes('hindi')
        );
        const selectedVoice = hindiVoice || sortedVoices[0];
        speechRef.current.voice = selectedVoice;
        setSelectedVoice(sortedVoices.indexOf(selectedVoice));
      }
    };

  
    loadVoices();


    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {

      window.speechSynthesis.cancel();
      setIsPlaying(false);
    };
  }, []);

  const handleVoiceChange = (e) => {
    const voiceIndex = parseInt(e.target.value);
    setSelectedVoice(voiceIndex);
    if (voices[voiceIndex]) {
      speechRef.current.voice = voices[voiceIndex];
    }
  };

  const handleListen = () => {
    if (text.trim()) {

      window.speechSynthesis.cancel();
      speechRef.current.text = text;
      window.speechSynthesis.speak(speechRef.current);
    }
  };

  return (
    <div className="hero">
      <h1>Text To Speech <span>Converter</span></h1>
      <textarea
        placeholder="Write anything here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="row">
        <select 
          value={selectedVoice} 
          onChange={handleVoiceChange}
          className="voice-select"
          style={{
            backgroundImage: `url(${dropdownIcon})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: '16px',
            backgroundPositionX: 'calc(100% - 25px)',
            backgroundPositionY: '20px'
          }}
        >
          {voices.map((voice, index) => {
            const isHindi = voice.lang.toLowerCase().includes('hi') || voice.name.toLowerCase().includes('hindi');
            // Shorten name for mobile display
            const shortName = voice.name.length > 30 ? voice.name.substring(0, 27) + '...' : voice.name;
            const displayName = isHindi 
              ? `${shortName} (Hindi)` 
              : `${shortName} (${voice.lang})`;
            
            return (
              <option key={index} value={index}>
                {displayName}
              </option>
            );
          })}
        </select>
        <button onClick={handleListen}>
          <img src={playIcon} alt="play" />
          Listen
        </button>
      </div>
      <br />
      {isPlaying && (
        <div className="voice-wave-container">
          <div className="voice-wave">
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
          </div>
        </div>
      )}
      <br />
     
    </div>
  );
}

export default App;
