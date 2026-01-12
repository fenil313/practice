import React, { useState } from "react";

function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState("");

    function calculate(op) {
        const a = Number(num1);
        const b = Number(num2);

        if (op === "+") setResult(a + b);
        if (op === "-") setResult(a - b);
        if (op === "*") setResult(a * b);
        if (op === "/") setResult(b !== 0 ? a / b : "Error");
    }
    function clearAll() {
        setNum1("");
        setNum2("");
        setResult("");
    }

    return (
        <div style={{ marginTop: "50px" }}>
            <h2 align="center">Simple Calculator</h2>

            <table border="5" align="center" cellPadding="10">
                <tbody>
                    <tr>
                        <td>Number 1</td>
                        <td>
                            <input
                                type="text"
                                value={num1}
                                onChange={(e) => setNum1(e.target.value)}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>Number 2</td>
                        <td>
                            <input
                                type="text"
                                value={num2}
                                onChange={(e) => setNum2(e.target.value)}
                            />
                        </td>
                    </tr>

                    <tr >
                        <td colSpan="2" align="center" >
                            <button onClick={() => calculate("+")}> + </button>&nbsp;&nbsp;
                            <button onClick={() => calculate("-")}> - </button>&nbsp;&nbsp;
                            <button onClick={() => calculate("*")}> * </button>&nbsp;&nbsp;
                            <button onClick={() => calculate("/")}> / </button>&nbsp;&nbsp;
                            <button onClick={clearAll}>C</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Result</td>
                        <td>
                            <input type="text" value={result} readOnly />
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Calculator;