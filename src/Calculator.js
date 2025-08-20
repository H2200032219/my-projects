// Calculator.js
import React, { useState } from 'react';
import CalculatorDisplay from './CalculatorDisplay';
import CalculatorButton from './CalculatorButton';

const Calculator = () => {
  const [input, setInput] = useState('');

  const handleButtonClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput('');
  };

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch (error) {
      setInput('Error');
    }
  };

  return (
    <div className="calculator">
      <CalculatorDisplay value={input} />
      <div className="button-container">
        <CalculatorButton label="1" onClick={() => handleButtonClick('1')} />
        {/* Add more buttons for other digits and operators */}
        <CalculatorButton label="C" onClick={handleClear} />
        <CalculatorButton label="=" onClick={handleCalculate} />
      </div>
    </div>
  );
};

export default Calculator;
