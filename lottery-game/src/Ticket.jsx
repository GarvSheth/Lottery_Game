import { useState } from "react";
import "./Ticket.css"

export default function Ticket() {
    return(
        <div>
            <div>
                <button>Generate ticket</button>
                <div className="ticket">
                    <h3>Lottery Number:</h3>
                </div>
            </div>
        </div>
    )
}