import { useState } from "react";

export default function Bowler(){
    const [balls, countBalls] = useState(0);
    
    const handleBalls = () =>{
        const updateBalls = balls + 1;
        countBalls(updateBalls);
    }
    return(
        <div>
            <h3>Players: BanglaBowler</h3>
            <h1>Balls:{balls}</h1>
            {
               balls === 6 && <p>Overs</p>
            }
            <button onClick={handleBalls}>Balls</button>
            
        </div>
    )


}


