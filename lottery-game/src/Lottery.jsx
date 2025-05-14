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
            <div style={{textAlign: "left"}}>
                <ul>
                    <li style={{marginBottom: "5px"}}>Click the generate button below</li>
                    <li style={{marginBottom: "5px"}}>If the sum of the digits of the lottery ticket you got equals 15 then you won</li>
                    <li style={{marginBottom: "5px"}}>Make sure to try again till you don't win</li>
                </ul>
            </div>
        </div>
        <br /><br />
        <Ticket />
        </>
    )
}