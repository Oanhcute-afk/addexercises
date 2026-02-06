import { useEffect } from "react";

function EffectOnce() {
  useEffect(() => {
    console.log("Component vừa mount");

    return () => {
      console.log("Component unmount");
    };
  }, []);

  return <h3>Hello</h3>;
}
//return () => {} = cleanup khi unmount

export default EffectOnce;
