import { Link } from 'react-router-dom';
// @ts-ignore
import './Home.css';
// @ts-ignore
import Rick from '../../Images/ImgInProgram/Rick.png';
import { useState } from 'react';

export default function Home() {
  const [hoveredInfo, setHoveredInfo] = useState<string | null>(null);
  return (
    <div className="home-screen">
      {hoveredInfo && (
        <div className="info-box">
          <h3>// INFO TERMINÁL</h3>
          <p>{hoveredInfo}</p>
        </div>
      )}
      <h1>DIMENSION C-137 NETWORKING</h1>
      <h2>Wubba Lubba Dub Dub! Vítej v dimenzi C-137</h2>
      <img src={Rick} alt="Rick" className="rick-character" />
      <main className="home-main">
        <div className="menu-buttons">
          <button onMouseEnter={() => setHoveredInfo("V této kapitole zjistíš, co je to počítačová síť, jak fungují IP adresy, masky sítě a základy síťové komunikace.")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/teorie">Teorie sítí</Link></button>
          <button onMouseEnter={() => setHoveredInfo("V této kapitole se naučíš základy subnettingu a jak rozdělit sítě na menší podsítě.")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/navod">Tajný návod na subnetting</Link></button>
          <button onMouseEnter={() => setHoveredInfo("V této kapitole si vyzkoušíš praktické aplikace získaných znalostí.")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/vypocet">Praktické procvičování</Link></button>
          <button onMouseEnter={() => setHoveredInfo("V této kapitole si vyzkoušíš své znalosti ve formě kvizu.")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/kviz">Kviz</Link></button>
        </div>
      </main>
    </div>
  );
}