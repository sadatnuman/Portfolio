"use client";

import { useEffect, useState } from "react";

// Typing animation for the hero role line. Screen readers get the full list once.
export default function Typed({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let len = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = words[i];
      if (!deleting) {
        len++;
        setText(word.slice(0, len));
        if (len === word.length) {
          deleting = true;
          timer = setTimeout(step, 1500);
          return;
        }
      } else {
        len--;
        setText(word.slice(0, len));
        if (len === 0) {
          deleting = false;
          i = (i + 1) % words.length;
        }
      }
      timer = setTimeout(step, deleting ? 50 : 90);
    };
    timer = setTimeout(step, 1800);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="text-foreground">
        {text}
      </span>
      <span aria-hidden="true" className="ml-1 inline-block h-6 w-[3px] animate-blink bg-primary" />
    </>
  );
}
