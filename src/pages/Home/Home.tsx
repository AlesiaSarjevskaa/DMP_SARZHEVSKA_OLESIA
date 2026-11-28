import React from 'react';
import { Link } from 'react-router-dom';
// @ts-ignore
import './Home.css';

export default function Home() {
  return (
    <div className="home-screen">
      <h1>DIMENSION C-137 NETWORKING</h1>
      <main className="home-main">
        <div className="menu-buttons">
          <button><Link to="/teorie">Teorie sítí</Link></button>
          <button><Link to="/navod">Tajný návod na subnetting</Link></button>
          <button><Link to="/vypocet">Praktické procvičování</Link></button>
        </div>
      </main>
    </div>
  );
}