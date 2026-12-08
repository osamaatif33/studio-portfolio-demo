"use client";

import { useState } from "react";

export default function Appreciate({ count, labels = {} }) {
  const [n, setN] = useState(Number(String(count).replace(/[^0-9]/g, "")) || 0);
  const [done, setDone] = useState(false);

  return (
    <div className="appreciate">
      <p>
        {done ? labels.thanks || "Thanks — noted on this device only." : labels.appreciate || "If this project fits what you need, appreciate it."}
      </p>
      <button
        className={`btn ${done ? "btn-ghost" : "btn-gold"}`}
        onClick={() => {
          if (done) return;
          setN((v) => v + 1);
          setDone(true);
        }}
      >
        {done ? labels.appreciated || "Appreciated" : labels.appreciate || "Appreciate project"} · {n}
      </button>
    </div>
  );
}
