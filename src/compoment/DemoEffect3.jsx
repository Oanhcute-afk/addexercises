import { useState, useEffect } from "react";

function EffectWithDep() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count thay đổi:", count);
  }, [count]);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
//Khi dep thay đổi là chạy
export default EffectWithDep;
