import './Home.css';

import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { useEffect, useState } from 'react';

const generateHexPassword = (length: number) => {
  const bytes = new Uint8Array(Math.ceil(length / 2));
  window.crypto.getRandomValues(bytes);
  let hex = '';
  bytes.forEach((byte) => {
    hex += byte.toString(16).padStart(2, '0');
  });
  hex = hex.slice(0, length);
  let result = '';
  for (let i = 0; i < hex.length; i++) {
    const randomBit = new Uint8Array(1);
    window.crypto.getRandomValues(randomBit);
    result += randomBit[0] % 2 === 0 ? hex[i].toUpperCase() : hex[i].toLowerCase();
  }
  return result;
};

const Home: React.FC = () => {
  const [senha24, setSenha24] = useState('');
  const [senha16, setSenha16] = useState('');
  const [senha8, setSenha8] = useState('');

  const handleRegenerate = () => {
    setSenha24(generateHexPassword(24));
    setSenha16(generateHexPassword(16));
    setSenha8(generateHexPassword(8));
  };

  const copyToClipboard = (text: string) => {
    if (!text) {
      return;
    }
    navigator.clipboard.writeText(text).catch(() => {
      /* ignore copy failures silently */
    });
  };

  useEffect(() => {
    handleRegenerate();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Gerador de Senhas Seguras</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Gerador de Senhas Seguras</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="homePageContainer">
          <div className="homeCard">
            <h2 className="homeTitle">Senha Hexadecimal Segura</h2>
            <div className="homeLabelRow">
              <label className="homeLabel" htmlFor="senha24">Senha de 24 dígitos</label>
              <button
                type="button"
                className="homeCopyButton"
                onClick={() => copyToClipboard(senha24)}
                title="Copiar senha de 24 dígitos"
                aria-label="Copiar senha de 24 dígitos"
              >
                📋
              </button>
            </div>
            <input id="senha24" type="text" readOnly value={senha24} className="homeInput" />
            <div className="homeLabelRow">
              <label className="homeLabel" htmlFor="senha16">Senha de 16 dígitos</label>
              <button
                type="button"
                className="homeCopyButton"
                onClick={() => copyToClipboard(senha16)}
                title="Copiar senha de 16 dígitos"
                aria-label="Copiar senha de 16 dígitos"
              >
                📋
              </button>
            </div>
            <input id="senha16" type="text" readOnly value={senha16} className="homeInput" />
            <div className="homeLabelRow">
              <label className="homeLabel" htmlFor="senha8">Senha de 8 dígitos</label>
              <button
                type="button"
                className="homeCopyButton"
                onClick={() => copyToClipboard(senha8)}
                title="Copiar senha de 8 dígitos"
                aria-label="Copiar senha de 8 dígitos"
              >
                📋
              </button>
            </div>
            <input id="senha8" type="text" readOnly value={senha8} className="homeInput" />
            <IonButton expand="block" color="primary" onClick={handleRegenerate} className="homeButton">
              Regenerar
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
