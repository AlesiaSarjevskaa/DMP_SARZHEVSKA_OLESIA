import { Link } from 'react-router-dom';
// @ts-ignore
import './Wellcome.css';

export default function Wellcome() {
  return (
    <div className="welcome-screen">
      <main className="main">
        <svg className="borders" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
          <path className="frame-outer" d="M24 2 H826 L854 30 H976 L998 52 V536 L976 558 H24 L2 536 V26 Z" />
          <path className="frame-inner" d="M31 12 H820 L849 40 H971 L988 57 V531 L970 548 H30 L12 530 V32 Z" />
          <path className="frame-detail" d="M864 17 H964 M878 24 H973 M35 24 H240 M760 536 H956" />
        </svg>
        <div className="text">
          <h1>Hele, nemám celej den.</h1>
          <p>Multivesmír se sám nezachrání a ty potřebuješ pochopit sítě, abys v týhle realitě úspěšně doklepal maturitu.</p>
          <p>V dimenzi C-137 tě čeká teorie, počítání subnetů, ze kterého tě rozbolí hlava, a květnatý kvíz.</p>
          <p>Skoč do portálu, ať s tím pohneme, než mě to přestane bavit.</p>
          <Link className="button" to="/home">SKOK DO C-137 ↗</Link>
        </div>
      </main>
    </div>
  );
}
