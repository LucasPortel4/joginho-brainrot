import React, { useState } from 'react';
import { Sparkles, Trophy } from 'lucide-react';

const BrainrotLootbox = () => {
  const [balance, setBalance] = useState(1000);
  const [inventory, setInventory] = useState([]);
  const [isOpening, setIsOpening] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [wonItem, setWonItem] = useState(null);
  const [rollingItems, setRollingItems] = useState([]);
  const [startAnimation, setStartAnimation] = useState(false);

  const rarities = {
    common: { color: '#B0B0B0', glow: '#D3D3D3', chance: 0.80, label: 'Comum', price: 20 },
    rare: { color: '#5E98D9', glow: '#7FB3FF', chance: 0.15, label: 'Raro', price: 50 },
    epic: { color: '#8847FF', glow: '#A66FFF', chance: 0.04, label: 'Épico', price: 150 },
    legendary: { color: '#FFD700', glow: '#FFF44F', chance: 0.009, label: 'Lendário', price: 500 },
    mythic: { color: '#FF4444', glow: '#FF6666', chance: 0.001, label: 'Mítico', price: 2000 }
  };

  const brainrots = [
    { name: 'bruunnnbruunnn-patapin', rarity: 'common', imageFile: '/images/bruunnnbruunnn-patapin.png' },
    { name: 'trulimero-trulicina', rarity: 'common', imageFile: '/images/trulimero-trulicina.png' },
    { name: 'Bonneco-Ambalabu', rarity: 'common', imageFile: '/images/Bonneco-Ambalabu.png' },
    { name: 'bombini-gussini', rarity: 'common', imageFile: '/images/bombini-gussini.png' },
    { name: 'frulli-frulla', rarity: 'rare', imageFile: '/images/frulli-frulla.png' },
    { name: 'tripi-tropi', rarity: 'rare', imageFile: '/images/tripi-tropi.png' },
    { name: 'capuccino-assassino', rarity: 'rare', imageFile: '/images/capuccino-assassino.png' },
    { name: 'girrafa-celeste', rarity: 'rare', imageFile: '/images/girrafa-celeste.png' },
    { name: '67', rarity: 'epic', imageFile: '/images/67.png' },
    { name: 'ballerina capucina', rarity: 'epic', imageFile: '/images/ballerina capucina.png' },
    { name: 'Los-tralaleritos', rarity: 'epic', imageFile: '/images/Los-tralaleritos.png' },
    { name: 'lavaca-saturno-saturnita', rarity: 'legendary', imageFile: '/images/lavaca-saturno-saturnita.png' },
    { name: 'Tung-Tung-Sahur', rarity: 'legendary', imageFile: '/images/Tung-Tung-Sahur.png' },
    { name: 'periclis-pombini', rarity: 'mythic', imageFile: '/images/periclis-pombini.png' }
  ];

  const casePrice = 10;

  const sellItem = (itemId) => {
    const item = inventory.find(inv => inv.id === itemId);
    if (item) {
      const sellPrice = rarities[item.rarity].price;
      setBalance(balance + sellPrice);
      setInventory(inventory.filter(inv => inv.id !== itemId));
    }
  };

  const getRandomItem = () => {
    const rand = Math.random();
    let cumulative = 0;
    
    for (const [rarity, data] of Object.entries(rarities)) {
      cumulative += data.chance;
      if (rand <= cumulative) {
        const items = brainrots.filter(item => item.rarity === rarity);
        return items[Math.floor(Math.random() * items.length)];
      }
    }
    return brainrots[0];
  };

  const generateRollingItems = (winningItem) => {
    const items = [];
    // Gera 30 items antes do vencedor
    for (let i = 0; i < 30; i++) {
      items.push(getRandomItem());
    }
    // Coloca o item vencedor no meio (posição 30)
    items.push(winningItem);
    console.log('Item colocado na posição 30:', winningItem);
    // Gera 20 items depois do vencedor
    for (let i = 0; i < 20; i++) {
      items.push(getRandomItem());
    }
    console.log('Total de items:', items.length);
    console.log('Todos os items:', items.map((it, idx) => `${idx}: ${it.name}`));
    return items;
  };

  const openCase = () => {
    if (balance < casePrice || isOpening) return;
    
    setBalance(balance - casePrice);
    setIsOpening(true);
    setShowResult(false);
    setStartAnimation(false);
    
    const winningItem = getRandomItem();
    const items = generateRollingItems(winningItem);
    
    // Verificar qual item está na posição 30
    console.log('Item vencedor gerado:', winningItem);
    console.log('Item na posição 30:', items[30]);
    
    setWonItem(items[30]); // Usar o item que está REALMENTE na posição 30
    setRollingItems(items);
    
    // Iniciar animação após renderizar
    setTimeout(() => {
      setStartAnimation(true);
    }, 100);
    
    // Mostrar resultado
    setTimeout(() => {
      setShowResult(true);
      setIsOpening(false);
      setInventory([...inventory, { ...items[30], id: Date.now() }]);
    }, 5500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      color: 'white',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 'bold',
            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem'
          }}>
            BRAINROT CASES
          </h1>
          <p style={{ color: '#a0aec0', fontSize: '1.1rem' }}>Sistema de Lootbox Feito por Lucas Portela</p>
        </div>

        {/* Balance */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '2rem',
          marginBottom: '2rem',
          textAlign: 'center',
          border: '1px solid rgba(102, 126, 234, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fbbf24' }}>
            💰 ${balance}
          </div>
          <div style={{ color: '#a0aec0', marginTop: '0.5rem' }}>Seu Saldo</div>
        </div>

        {/* Case Opening Area */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '2rem',
          marginBottom: '2rem',
          border: '1px solid rgba(102, 126, 234, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: '2rem',
              borderRadius: '20px',
              marginBottom: '1rem',
              boxShadow: '0 10px 40px rgba(102, 126, 234, 0.4)'
            }}>
              <Sparkles size={48} style={{ color: 'white' }} />
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
              Brainrot Case
            </h2>
            <p style={{ color: '#fbbf24', fontSize: '1.5rem', fontWeight: 'bold' }}>
              ${casePrice}
            </p>
          </div>

          {/* Rolling Animation */}
          {isOpening && rollingItems.length > 0 && (
            <div style={{
              position: 'relative',
              height: '200px',
              marginBottom: '2rem',
              overflow: 'hidden',
              borderRadius: '15px',
              background: 'rgba(0, 0, 0, 0.3)',
              border: '2px solid rgba(102, 126, 234, 0.5)'
            }}>
              {/* Linha vermelha do meio */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                width: '3px',
                height: '100%',
                background: 'linear-gradient(180deg, transparent, #ef4444, transparent)',
                zIndex: 10,
                transform: 'translateX(-50%)',
                boxShadow: '0 0 20px #ef4444'
              }}></div>
              
              {/* Container dos items */}
              <div style={{
                display: 'flex',
                gap: '1rem',
                position: 'absolute',
                top: '50%',
                left: startAnimation ? 'calc(50% - 4560px)' : '50%',
                transform: 'translateY(-50%)',
                transition: startAnimation ? 'left 5s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none'
              }}>
                {rollingItems.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      flexShrink: 0,
                      width: '130px',
                      height: '130px',
                      borderRadius: '15px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `linear-gradient(135deg, ${rarities[item.rarity].color}, ${rarities[item.rarity].glow})`,
                      boxShadow: `0 0 25px ${rarities[item.rarity].glow}80`,
                      border: '2px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <img 
                      src={item.imageFile} 
                        alt={item.name} 
                        style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '0.5rem' }}
                        />
                    <div style={{
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      padding: '0 0.5rem'
                    }}>
                      {item.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Result */}
          {showResult && wonItem && (
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                display: 'inline-block',
                padding: '3rem',
                borderRadius: '20px',
                marginBottom: '1rem',
                background: `linear-gradient(135deg, ${rarities[wonItem.rarity].color}, ${rarities[wonItem.rarity].glow})`,
                boxShadow: `0 0 60px ${rarities[wonItem.rarity].glow}`,
                animation: 'pulse 1.5s ease-in-out infinite',
                border: '3px solid rgba(255, 255, 255, 0.3)'
              }}>
                <img 
                  src={wonItem.imageFile} 
                   alt={wonItem.name} 
                    style={{ width: '120px', height: '120px', objectFit: 'contain', marginBottom: '1rem' }}
                    />
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                  {wonItem.name}
                </div>
                <div style={{ fontSize: '1.2rem', marginTop: '0.5rem', opacity: 0.9 }}>
                  {rarities[wonItem.rarity].label}
                </div>
              </div>
            </div>
          )}

          {/* Open Button */}
          <button
            onClick={openCase}
            disabled={isOpening || balance < casePrice}
            style={{
              width: '100%',
              padding: '1.5rem',
              borderRadius: '15px',
              fontWeight: 'bold',
              fontSize: '1.3rem',
              border: 'none',
              cursor: isOpening || balance < casePrice ? 'not-allowed' : 'pointer',
              background: isOpening || balance < casePrice
                ? 'linear-gradient(135deg, #4b5563, #6b7280)'
                : 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              transition: 'all 0.3s',
              boxShadow: isOpening || balance < casePrice
                ? 'none'
                : '0 10px 30px rgba(102, 126, 234, 0.4)',
            }}
            onMouseEnter={(e) => {
              if (!isOpening && balance >= casePrice) {
                e.target.style.transform = 'scale(1.02)';
                e.target.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.6)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = isOpening || balance < casePrice
                ? 'none'
                : '0 10px 30px rgba(102, 126, 234, 0.4)';
            }}
          >
            {isOpening ? '🎰 ABRINDO...' : balance < casePrice ? '❌ SALDO INSUFICIENTE' : '🎲 ABRIR CASE'}
          </button>
        </div>

        {/* Inventory */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '2rem',
          marginBottom: '2rem',
          border: '1px solid rgba(102, 126, 234, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{
            fontSize: '1.8rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Trophy size={28} /> Seu Inventário ({inventory.length})
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
            gap: '1rem'
          }}>
            {inventory.length === 0 ? (
              <div style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                color: '#a0aec0',
                padding: '3rem',
                fontSize: '1.1rem'
              }}>
                🎁 Seu inventário está vazio. Abra algumas cases!
              </div>
            ) : (
              inventory.map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderRadius: '15px',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `linear-gradient(135deg, ${rarities[item.rarity].color}, ${rarities[item.rarity].glow})`,
                    boxShadow: `0 5px 20px ${rarities[item.rarity].glow}40`,
                    transition: 'transform 0.2s',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <img 
                    src={item.imageFile} 
                    alt={item.name} 
                    style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '0.5rem' }}
                    />
                  <div style={{
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    marginBottom: '0.25rem'
                  }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '0.75rem' }}>
                    {rarities[item.rarity].label}
                  </div>
                  <button
                    onClick={() => sellItem(item.id)}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'rgba(34, 197, 94, 0.9)',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(34, 197, 94, 1)';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(34, 197, 94, 0.9)';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    💰 Vender ${rarities[item.rarity].price}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Rarities Legend */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '2rem',
          border: '1px solid rgba(102, 126, 234, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
            📊 Raridades e Preços
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem'
          }}>
            {Object.entries(rarities).map(([key, data]) => (
              <div key={key} style={{ textAlign: 'center' }}>
                <div style={{
                  width: '100%',
                  padding: '1rem',
                  borderRadius: '12px',
                  marginBottom: '0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  background: `linear-gradient(135deg, ${data.color}, ${data.glow})`,
                  boxShadow: `0 5px 20px ${data.glow}40`,
                  border: '2px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <div style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{data.label}</div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>💰 ${data.price}</div>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#a0aec0' }}>
                  {(data.chance * 100).toFixed(1)}% chance
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

export default BrainrotLootbox;