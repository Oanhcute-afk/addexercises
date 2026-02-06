import { useMemo, useState } from "react";

function SumExample() {
  const [num, setNum] = useState(1);
  const [dark, setDark] = useState(false);

  const total = useMemo(() => {
    console.log("Đang tính...");
    let sum = 0;
    for (let i = 0; i < 100000000; i++) {
      sum += num;
    }
    return sum;
  }, [num]);

  return (
    <div style={{ background: dark ? "#333" : "#fff" }}>
      <input type="number" onChange={e => setNum(+e.target.value)} />
      <p>{total}</p>
      <button onClick={() => setDark(!dark)}>Toggle</button>
    </div>
  );
}
// ghi nhớ giá trị tính toán nặng, tránh tính lại không cần thiết
export default SumExample;
