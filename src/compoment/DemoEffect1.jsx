import { useState, useEffect } from "react";

function EffectEveryRender() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Render lại rồi nè");
  });

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default EffectEveryRender;