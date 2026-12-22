import React, { useState } from 'react';
import { Coins } from 'lucide-react';
import Card from './Card';

const CurrencyManager = ({ currency, onUpdate }) => {
  const [customAmounts, setCustomAmounts] = useState({});
  const currencyTypes = ['copper', 'silver', 'gold', 'platinum']; // removed electrum

  const handleChange = (type, delta) => {
    const currentAmount = currency[type] || 0;
    const newAmount = Math.max(0, currentAmount + delta);
    onUpdate(type, newAmount);
  };

  const handleCustomChange = (type) => {
    const amount = parseInt(customAmounts[type]) || 0;
    if (amount > 0) {
      handleChange(type, amount);
      setCustomAmounts(prev => ({ ...prev, [type]: '' }));
    }
  };

  const handleCustomDecrease = (type) => {
    const amount = parseInt(customAmounts[type]) || 0;
    if (amount > 0) {
      handleChange(type, -amount);
      setCustomAmounts(prev => ({ ...prev, [type]: '' }));
    }
  };

  const renderCurrencyType = (type) => (
    <div key={type} className={`currency-card currency-${type} p-4 rounded-lg`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="currency-icon" aria-hidden="true"><Coins size={19} strokeWidth={1.9} /></span>
          <span className="currency-name font-bold capitalize text-lg">{type}</span>
        </div>
        <span className="currency-total text-3xl font-bold">{currency[type] || 0}</span>
      </div>

      {/* Quick adjust buttons */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <button
          onClick={() => handleChange(type, 1)}
          className="currency-adjust is-positive rounded p-2 font-semibold shadow-sm"
        >
          +1
        </button>
        <button
          onClick={() => handleChange(type, -1)}
          className="currency-adjust is-negative rounded p-2 font-semibold shadow-sm"
        >
          -1
        </button>
        <button
          onClick={() => handleChange(type, 5)}
          className="currency-adjust is-positive rounded p-2 font-semibold shadow-sm"
        >
          +5
        </button>
        <button
          onClick={() => handleChange(type, -5)}
          className="currency-adjust is-negative rounded p-2 font-semibold shadow-sm"
        >
          -5
        </button>
      </div>

      {/* Custom amount input */}
      <div className="space-y-2">
        <input
          type="number"
          value={customAmounts[type] || ''}
          onChange={(e) => setCustomAmounts(prev => ({ 
            ...prev, 
            [type]: e.target.value 
          }))}
          className="sheet-input w-full font-semibold"
          placeholder="Enter amount..."
          min="0"
        />
        <div className="flex space-x-2">
          <button
            onClick={() => handleCustomDecrease(type)}
            className="currency-adjust is-negative flex-1 rounded p-2 font-semibold shadow-sm disabled:opacity-50"
            disabled={!customAmounts[type]}
          >
            Remove
          </button>
          <button
            onClick={() => handleCustomChange(type)}
            className="currency-adjust is-positive flex-1 rounded p-2 font-semibold shadow-sm disabled:opacity-50"
            disabled={!customAmounts[type]}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <Card>
      <Card.Header>Currency</Card.Header>
      <Card.Content>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currencyTypes.map(type => renderCurrencyType(type))}
        </div>
      </Card.Content>
    </Card>
  );
};

export default CurrencyManager;
