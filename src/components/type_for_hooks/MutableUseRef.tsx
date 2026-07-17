import { useEffect, useRef, useState } from "react";

const MutableUseRef = () => {
  const [count, setCount] = useState<number>(0);

  const intervalRef = useRef<number | null>(null);
  const stopInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount((count) => count + 1);
    }, 1000);

    return () => {
      stopInterval();
    };
  }, []);

  return <h2>{count}</h2>;
};
export default MutableUseRef;
