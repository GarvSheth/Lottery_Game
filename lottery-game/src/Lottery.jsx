import React from "react";
import { useState } from "react";
import Ticket from "./Ticket";

export default function Lottery() {
    return(
        <>
        <h2>WELCOME TO LOTTERY GAME</h2>
        <div>
            <p>
                Follow the given instruction to play the game:
            </p>
            <div style={{width: "60%"}}>
                <ul>
                    <li>abc</li>
                    <li>snvenr</li>
                    <li>aldfor</li>
                </ul>
            </div>
        </div>
        <br /><br /><br />
        <Ticket />
        </>
    )
}