import { useState } from "react";
import "./Ticket.css"

export default function Ticket() {

    let [number, setNumber] = useState(0);

    let randomNumber = () => {
        const newnumber = Math.floor(Math.random() * 1000);
        setNumber(newnumber);
    }

    let Result = () => {
        const hundreds = Math.floor(number / 100);
        const tens = Math.floor((number % 100) / 10);
        const ones = number % 10;

        if (hundreds + tens + ones === 15) {
            return "Won, Congo";
        }
        return "Lost, Try Again";
    };

    return(
        <div>
            <div>
                <button onClick={randomNumber} className="generate_btn">Generate ticket</button>
                <div className="ticket">
                    <h3>Lottery Number : {number}</h3>
                </div>
                <div>You've {Result()}</div>
            </div>
        </div>
    )
}