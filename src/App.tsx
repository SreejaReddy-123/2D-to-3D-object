import { useRef, useState } from "react";
import Layout from "./components/Layout";

export default function App() {
  const [foldAngle, setFoldAngle] = useState(0);
  const timerRef = useRef<number | null>(null);

  const animateTo = (target: number) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = window.setInterval(() => {
      setFoldAngle((current) => {
        if (Math.abs(current - target) <= 2) {
          clearInterval(timerRef.current!);
          return target;
        }

        return current < target
          ? current + 2
          : current - 2;
      });
    }, 16);
  };

  return (
    <Layout
      foldAngle={foldAngle}
      onFold={() => animateTo(90)}
      onUnfold={() => animateTo(0)}
    />
  );
}