import { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);
    //Khi setCount → component render lại
    return (
        <div>
            <p>Giá trị: {count}</p>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>
        </div>
    )
}
export default Counter;