import { useEffect, useState } from "react";

// Types and deletes each word in the list, one after another.
export default function useTypingEffect(words, typeSpeed = 90, pauseTime = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const isWordComplete = !isDeleting && text === currentWord;

    const timer = setTimeout(
      () => {
        if (isWordComplete) {
          setIsDeleting(true);
        } else if (isDeleting && text === "") {
          setIsDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
        } else {
          const nextLength = text.length + (isDeleting ? -1 : 1);
          setText(currentWord.slice(0, nextLength));
        }
      },
      isWordComplete ? pauseTime : isDeleting ? 45 : typeSpeed
    );

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typeSpeed, pauseTime]);

  return text;
}
