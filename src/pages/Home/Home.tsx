import { Link } from 'react-router-dom';
// @ts-ignore
import './Home.css';
// @ts-ignore
import Rick2 from '../../Images/ImgInProgram/rick2.png';
import { useState } from 'react';

export default function Home() {
  const [hoveredInfo, setHoveredInfo] = useState<string | null>(null);

  return (
    <div className="home-screen">
      <header className="title">
        <h1>DIMENSION C-137 NETWORKING</h1>
        <h2>Wubba Lubba Dub Dub! Vítej v dimenzi C-137</h2>
      </header>

      {hoveredInfo && (
        <aside className="info">
          <h3>INFO TERMINÁL</h3>
          <p>{hoveredInfo}</p>
        </aside>
      )}

      <main className="home-main">
        <nav className="menu-buttons">
          <Link
            to="/teorie"
            className="button"
            onMouseEnter={() =>
              setHoveredInfo(
                'Než začneš cestovat mezidimenzionálními sítěmi, musíš pochopit základy. Zjistíš, co je to počítačová síť, jak fungují IP adresy, masky sítě a proč bez nich tvůj plazmový granát netrefí cíl.'
              )
            }
            onMouseLeave={() => setHoveredInfo(null)}
          >
            <span className="button-title">TEORIE</span>
            <span className="button-text">Základy multiverzu (Teorie)</span>
          </Link>

          <Link
            to="/navod"
            className="button"
            onMouseEnter={() =>
              setHoveredInfo(
                'Zapomeň na nudné poučky ze školy. V této kapitole ti Rick ukáže svůj tajný postup, jak rozdělit síť na menší podsítě a spočítat všechno z hlavy za pár vteřin – bez zdlouhavého převádění do binární soustavy.'
              )
            }
            onMouseLeave={() => setHoveredInfo(null)}
          >
            <span className="button-title">METODIKA</span>
            <span className="button-text">Rickův plán na subnetting</span>
          </Link>

          <Link
            to="/vypocet"
            className="button"
            onMouseEnter={() =>
              setHoveredInfo(
                'Čas otestovat teorii v praxi! Zadej vlastní prefix hlavní sítě a vyzkoušej si reálné rozdělení kapacity pro jednotlivá oddělení (VLSM) přesně podle zadání z galaktické akademie.'
              )
            }
            onMouseLeave={() => setHoveredInfo(null)}
          >
            <span className="button-title">PRAXE</span>
            <span className="button-text">Subnetting Laboratoř</span>
          </Link>

          <Link
            to="/kviz"
            className="button"
            onMouseEnter={() =>
              setHoveredInfo(
                'Zkouška dospělosti v multiverzu. Odpověz na záludné otázky ze sítí dřív, než nám dojde energie v portálové zbrani. Zvládneš to bez chyby?'
              )
            }
            onMouseLeave={() => setHoveredInfo(null)}
          >
            <span className="button-title">TEST</span>
            <span className="button-text">Závěrečný test dimenze</span>
          </Link>
        </nav>
      </main>

      <img src={Rick2} alt="Rick" className="rick" />
    </div>
  );
}