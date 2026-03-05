import useCalculator from "../../hooks/useCalculator";
import type { CalcOp } from "../../hooks/useCalculator";

export default function Calculator() {
    const { input1, input2, result, color, setInput1, setInput2, calculate, clear } =
        useCalculator();

    function onOp(op: CalcOp) {
        calculate(op);
    }

    return (
        <>
            <div className="calculator">
                <h2>Jenny&apos;s Calculator</h2>
            </div>

            <div className="calc__inputs">
                <div className="field">
                    <label htmlFor="first">First number:</label>
                    <input
                        id="first"
                        type="number"
                        step="any"
                        value={input1}
                        onChange={(e) => setInput1(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="second">Second number:</label>
                    <input
                        id="second"
                        type="number"
                        step="any"
                        value={input2}
                        onChange={(e) => setInput2(e.target.value)}
                    />
                </div>
            </div>

            <div className="calc__buttons">
                <button type="button" onClick={() => onOp("+")}>+</button>
                <button type="button" onClick={() => onOp("-")}>-</button>
                <button type="button" onClick={() => onOp("*")}>*</button>
                <button type="button" onClick={() => onOp("/")}>/</button>
                <button type="button" onClick={() => onOp("**")}>**</button>
                <button type="button" onClick={clear}>Clear</button>
            </div>

            <div className="calc__result">
                {/* no inline CSS requirement: see note below */}
                <h2 id="output" className={color === "red" ? "output-red" : "output-black"}>
                    {result}
                </h2>
            </div>
        </>
    );
}