import { useCallback, useState } from "react";

function Button({ onClick }) {
  console.log("Render button");
  return <button onClick={onClick}>Click</button>;
}

function DemoCallback() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div>
      <p>{count}</p>
      <Button onClick={handleClick} />
    </div>
  );
}
//ghi nhớ function, truyền function xuống component con
export default DemoCallback;
