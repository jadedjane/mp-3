import { useMemo, useState } from "react";

export type CalcOp = "+" | "-" | "*" | "/" | "**";

export default function useCalculator() {
    const [input1, setInput1] = useState("");
    const [input2, setInput2] = useState("");
    const [result, setResult] = useState<string>("");
    const [color, setColor] = useState("black");

    function setResultWithColor(value: number) {
        setColor(value < 0 ? "red" : "black");
        setResult(String(value));
    }

    function calculate(op: CalcOp) {
        // exponent: base = Number(input1), exp = parseInt(input2, 10)
        if (op === "**") {
            const base = Number(input1);
            const exp = parseInt(input2, 10);

            if (Number.isNaN(base) || Number.isNaN(exp)) {
                setColor("black");
                setResult("Error: enter numbers");
                return;
            }

            if (exp < 0) {
                setColor("black");
                setResult("Error: exponent must be ≥ 0");
                return;
            }

            let ans = 1;
            for (let i = 0; i < exp; i++) ans *= base;

            setResultWithColor(ans);
            return;
        }

        // + - * /: Number(...) parsing like MP-1
        const a = Number(input1);
        const b = Number(input2);

        if (Number.isNaN(a) || Number.isNaN(b)) {
            setColor("black");
            setResult("Error: enter numbers");
            return;
        }

        if (op === "/" && b === 0) {
            setColor("black");
            setResult("Error: divide by 0");
            return;
        }

        const ops: Record<Exclude<CalcOp, "**">, (x: number, y: number) => number> = {
            "+": (x, y) => x + y,
            "-": (x, y) => x - y,
            "*": (x, y) => x * y,
            "/": (x, y) => x / y,
        };

        const ans = ops[op](a, b);
        setResultWithColor(ans);
    }

    function clear() {
        setInput1("");
        setInput2("");
        setResult("");
        setColor("black");
    }

    return useMemo(
        () => ({
            input1,
            input2,
            result,
            color,
            setInput1,
            setInput2,
            calculate,
            clear,
        }),
        [input1, input2, result, color]
    );
}