const { useState } = React;

function Calculator() {
    const [firstNumber, setFirstNumber] = useState('');
    const [secondNumber, setSecondNumber] = useState('');
    const [result, setResult] = useState(null);

    const handleFirstNumberChange = (e) => {
        setFirstNumber(e.target.value);
    };

    const handleSecondNumberChange = (e) => {
        setSecondNumber(e.target.value);
    };

    const handleAdd = () => {
        const num1 = parseFloat(firstNumber);
        const num2 = parseFloat(secondNumber);
        
        if (!isNaN(num1) && !isNaN(num2)) {
            setResult(num1 + num2);
        }
    };

    const isButtonDisabled = firstNumber === '' || secondNumber === '';

    return (
        <div className="calculator">
            <h1 className="calculator-title">Simple Calculator</h1>
            <div className="calculator-container">
                <div className="input-group">
                    <label htmlFor="firstNumber">First Number:</label>
                    <input
                        id="firstNumber"
                        type="number"
                        value={firstNumber}
                        onChange={handleFirstNumberChange}
                        placeholder="Enter first number"
                        className="number-input"
                    />
                </div>
                
                <div className="input-group">
                    <label htmlFor="secondNumber">Second Number:</label>
                    <input
                        id="secondNumber"
                        type="number"
                        value={secondNumber}
                        onChange={handleSecondNumberChange}
                        placeholder="Enter second number"
                        className="number-input"
                    />
                </div>
                
                <button
                    onClick={handleAdd}
                    disabled={isButtonDisabled}
                    className={`add-button ${isButtonDisabled ? 'disabled' : ''}`}
                >
                    Add
                </button>
                
                {result !== null && (
                    <div className="result-container">
                        <h3 className="result-label">Result:</h3>
                        <div className="result-value">{result}</div>
                    </div>
                )}
            </div>
        </div>
    );
}
