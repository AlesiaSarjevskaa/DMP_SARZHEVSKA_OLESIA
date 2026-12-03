import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// @ts-ignore
import './Vypocet.css';

// popis podsite (vsechno co je potreba pro vypocet)
interface Subnet {
  id: number;
  name: string;
  numOfHosts: number;
  prefix?: number;
  network?: string;
  broadcast?: string;
  firstHost?: string;
  lastHost?: string;
}

interface VLSMProblem {
  mainNetwork: string; // ta vygenerovana hlavni sit
  mainPrefix: number; // prefix hlavni site
  subnets: Subnet[]; // vsechny podsiete s jejich vypocty
}

export default function Vypocet() {
  const [prefixInput, setPrefixInput] = useState<string>(''); // prefix co zada uzivatel
  const [error, setError] = useState<string>(''); // jesltli uzivatel zada spatny prefix, tak se problem nenastavi a zobrazi se error
  const [problem, setProblem] = useState<VLSMProblem | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: { prefix: string; net: string; bcast: string; first: string; last: string } }>({}); //ukladni odpovedi uzivatele pro kazdou podsit
  const [checked, setChecked] = useState(false); //kontrola
  const ipToInt = (ip: string) => ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0; // prevod ip adresy na 32 bit cislo
  const intToIp = (int: number) => [(int >>> 24) & 255, (int >>> 16) & 255, (int >>> 8) & 255, int & 255].join('.'); // prevod 32 bit cisla na ip adresu
  const generateProblem = (e?: React.FormEvent) => {if (e) e.preventDefault(); // zabrani refreshovani stranky po kliku na tlacitko generovat
  const cleanVal = (prefixInput || '').trim();
  const prefix = parseInt(cleanVal, 10);

    if (isNaN(prefix) || prefix < 8 || prefix > 28) {
      setError('Zadej platný prefix hlavní sítě mezi 8 a 28 (např. 24, 25).');
      setProblem(null);
      return;
    } // kontrola prefixu

    setError(''); //vymazani chybne zpravy
    setChecked(false); // vypne stav kontroly
    setUserAnswers({}); // vymazani odpovedi uzivatele

    const totalAddresses = Math.pow(2, 32 - prefix); // pro vypocet volnych bytu napr 32 - 24 = 8, 2^8 = 256, ale z toho se odectou 2 (network a broadcast) a zbyde 254

    let h1 = Math.floor(totalAddresses * 0.4); // 40% pro oddeleni A
    let h2 = Math.floor(totalAddresses * 0.2); // 20% pro oddeleni B
    let h3 = Math.floor(totalAddresses * 0.1); // 10% pro oddeleni C

    h1 = Math.max(10, Math.min(h1, 120)); // omezeni na 10-120 hostu pro oddeleni A
    h2 = Math.max(6, Math.min(h2, 60)); // omezeni na 6-60 hostu pro oddeleni B
    h3 = Math.max(2, Math.min(h3, 20)); // omezeni na 2-20 hostu pro oddeleni C

    // Vytvoření pole tří oddělení s jejich ID, názvy a přiřazenými počty hostů
    const subnets: Subnet[] = [ 
      { id: 1, name: 'Oddělení A', numOfHosts: h1 }, 
      { id: 2, name: 'Oddělení B', numOfHosts: h2 },
      { id: 3, name: 'Oddělení C', numOfHosts: h3 },
    ];

    subnets.sort((a, b) => b.numOfHosts - a.numOfHosts); // seřazení podle počtu hostů sestupně, aby se největší oddělení řešilo jako první

    // Generování náhodné hlavní sítě 
    const randomOctet = Math.floor(Math.random() * 20) + 1; // generuje náhodné číslo mezi 1 a 20 pro třetí oktet IP adresy
    const baseNetwork3Octet = `192.168.${randomOctet}.0`; // vkladani vygenerovaneho cisla do tretiho oktetu, aby vznikla hlavni sit

    let currentIpInt = ipToInt(baseNetwork3Octet); // preklad na 32 bit cislo


    // Vypočítání podsítí
    // map - prochází každou podsíť a provádí výpočty pro každou z nich, vrací nové pole s vypočítanými hodnotami
    // sub - V prvním průchodu je v sub uloženo Oddělení A (s jeho názvem a počtem hostů), ve druhém Oddělení B a ve třetím Oddělení C.
    const solvedSubnets = subnets.map(sub => {
      const totalNeeded = sub.numOfHosts + 2; // přidání 2 pro síťovou a broadcastovou adresu
      let bits = 0; //
      while (Math.pow(2, bits) < totalNeeded) {
        bits++;
      }
      const subPrefix = 32 - bits;
      const blockSize = Math.pow(2, bits);

      const netInt = currentIpInt;
      const bcastInt = netInt + blockSize - 1;
      const firstInt = netInt + 1;
      const lastInt = bcastInt - 1;

      currentIpInt = bcastInt + 1;

      return {
        ...sub,
        prefix: subPrefix,
        network: intToIp(netInt),
        broadcast: intToIp(bcastInt),
        firstHost: intToIp(firstInt),
        lastHost: intToIp(lastInt)
      };
    });

    setProblem({
      mainNetwork: baseNetwork3Octet, // použije se náš náhodně vygenerovaný řetězec
      mainPrefix: prefix,
      subnets: solvedSubnets
    });
  };

  const handleInputChange = (id: number, field: 'prefix' | 'net' | 'bcast' | 'first' | 'last', val: string) => {
    setUserAnswers(prev => ({
      ...prev,
      [id]: {
        prefix: prev[id]?.prefix || '',
        net: prev[id]?.net || '',
        bcast: prev[id]?.bcast || '',
        first: prev[id]?.first || '',
        last: prev[id]?.last || '',
        [field]: val
      }
    }));
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setChecked(true);
  };

  return (
    <div className="vypocet-screen">
      <Link to="/home" className="back-btn">← Zpět do dimenze C-137</Link>

      <h1>Subnetting Laboratoř</h1>
      <p className="subtitle">Zadej vlastní prefix hlavní sítě a spočítej podsítě včetně jejich prefixů.</p>

      <form onSubmit={generateProblem} className="prefix-input-box">
        <label htmlFor="prefix">Zadej prefix hlavní sítě (8-28):</label>
        <div className="input-row">
          <span className="slash">/</span>
          <input
            id="prefix"
            type="text"
            value={prefixInput}
            onChange={(e) => setPrefixInput(e.target.value)}
            maxLength={2}
            placeholder="24"
          />
          <button type="submit">Generovat zadání 🧪</button>
        </div>
        {error && <p className="error-msg">{error}</p>}
      </form>

      {problem && (
        <div className="problem-terminal" style={{ maxWidth: '850px' }}>
          <div className="target-ip" style={{ marginBottom: '20px' }}>
            <h2>Hlavní síť:</h2>
            <span className="ip-badge">{problem.mainNetwork} / {problem.mainPrefix}</span>
            <p className="mask-hint">Požadavky na hosty pro jednotlivá oddělení:</p>
            <ul style={{ color: '#39ff14', paddingLeft: '20px' }}>
              {problem.subnets.map(s => (
                <li key={s.id}><strong>{s.name}</strong>: {s.numOfHosts} hostů</li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleCheck} className="answers-form">
            {problem.subnets.map(sub => {
              const userSub = userAnswers[sub.id] || { prefix: '', net: '', bcast: '', first: '', last: '' };

              const isPrefixOk = checked && userSub.prefix.trim() === String(sub.prefix);
              const isNetOk = checked && userSub.net.trim() === sub.network;
              const isBcastOk = checked && userSub.bcast.trim() === sub.broadcast;
              const isFirstOk = checked && userSub.first.trim() === sub.firstHost;
              const isLastOk = checked && userSub.last.trim() === sub.lastHost;

              return (
                <div key={sub.id} className="subnet-card">
                  <h3 style={{ color: '#00e5ff', marginBottom: '10px' }}>{sub.name} ({sub.numOfHosts} hostů)</h3>

                  <div className="subnet-inputs-grid">
                    <div className="form-group">
                      <label>Prefix podsítě:</label>
                      <input
                        type="text"
                        value={userSub.prefix}
                        onChange={e => handleInputChange(sub.id, 'prefix', e.target.value)}
                        style={{ borderColor: checked ? (isPrefixOk ? '#39ff14' : '#ff3333') : '#00e5ff' }}
                        required
                        placeholder="26"
                      />
                    </div>
                    <div className="form-group">
                      <label>Síťová adresa:</label>
                      <input
                        type="text"
                        value={userSub.net}
                        onChange={e => handleInputChange(sub.id, 'net', e.target.value)}
                        style={{ borderColor: checked ? (isNetOk ? '#39ff14' : '#ff3333') : '#00e5ff' }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Broadcast adresa:</label>
                      <input
                        type="text"
                        value={userSub.bcast}
                        onChange={e => handleInputChange(sub.id, 'bcast', e.target.value)}
                        style={{ borderColor: checked ? (isBcastOk ? '#39ff14' : '#ff3333') : '#00e5ff' }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>První host:</label>
                      <input
                        type="text"
                        value={userSub.first}
                        onChange={e => handleInputChange(sub.id, 'first', e.target.value)}
                        style={{ borderColor: checked ? (isFirstOk ? '#39ff14' : '#ff3333') : '#00e5ff' }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Poslední host:</label>
                      <input
                        type="text"
                        value={userSub.last}
                        onChange={e => handleInputChange(sub.id, 'last', e.target.value)}
                        style={{ borderColor: checked ? (isLastOk ? '#39ff14' : '#ff3333') : '#00e5ff' }}
                        required
                      />
                    </div>
                  </div>

                  {checked && (!isPrefixOk || !isNetOk || !isBcastOk || !isFirstOk || !isLastOk) && (
                    <div style={{ marginTop: '10px', fontSize: '0.85rem', color: '#ff6666' }}>
                      Správně mělo být: Prefix: /{sub.prefix}, Síť: {sub.network}, Broadcast: {sub.broadcast}, První: {sub.firstHost}, Poslední: {sub.lastHost}
                    </div>
                  )}
                </div>
              );
            })}

            <button type="submit" className="verify-btn">Zkontrolovat celé zadání</button>
          </form>
        </div>
      )}
    </div>
  );
}