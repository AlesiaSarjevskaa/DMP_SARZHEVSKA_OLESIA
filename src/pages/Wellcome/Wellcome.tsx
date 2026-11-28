import React from 'react';
import { Link } from 'react-router-dom';
// @ts-ignore
import './Wellcome.css';


export default function Wellcome() {
    return (
        <div className="screen-wrapper">
            <main>
                <button><Link to="/home">SKOK DO C-137 ↗</Link></button>
                <div className="motivation_text">
                    <span>Hele, nemám celej den.</span>
                    <span>Multivesmír se sám nezachrání a ty potřebuješ pochopit sítě, abys v týhle realitě úspěšně doklepal maturitu.</span>
                    <span>V dimenzi C-137 tě čeká teorie, počítání subnetů, ze kterého tě rozbolí hlava, a květnatý kvíz.</span>
                    <span>Skoč do portálu, ať s tím pohneme, než mě to přestane bavit.</span>
                </div>
            </main>
        </div>
    );
}