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
          <button onMouseEnter={() => setHoveredInfo("Než začneš cestovat mezidimenzionálními sítěmi, musíš pochopit základy. Zjistíš, co je to počítačová síť, jak fungují IP adresy, masky sítě a proč bez nich tvůj plazmový granát netrefí cíl.")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/teorie">Základy multiverzu (Teorie)</Link></button>
          <button onMouseEnter={() => setHoveredInfo("Zapomeň na nudné poučky ze školy. V této kapitole ti Rick ukáže svůj tajný postup, jak rozdělit síť na menší podsítě a spočítat všechno z hlava za pár vteřin – bez zdlouhavého převádění do binární soustavy.")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/navod">Rickův plán na subnetting</Link></button>
          <button onMouseEnter={() => setHoveredInfo("Čas otestovat teorii v praxi! Zadej vlastní prefix hlavní sítě a vyzkoušej si reálné rozdělení kapacity pro jednotlivá oddělení (VLSM) přesně podle zadání z galaktické akademie.")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/vypocet">Subnetting Laboratoř</Link></button>
          <button onMouseEnter={() => setHoveredInfo("Zkouška dospělosti v multiverzu. Odpověz na záludné otázky ze sítí dřív, než nám dojde energie v portálové zbrani. Zvládneš to bez chyby?")}
            onMouseLeave={() => setHoveredInfo(null)}><Link to="/kviz">Závěrečný test dimenze</Link></button>
        </div>
      </main>
    </div>
  );
}