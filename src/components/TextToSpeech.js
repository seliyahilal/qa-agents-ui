import React from "react";

function App() {

  const speakResult = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  const handleResult = () => {
    const result = "Your test result is positive";
    speakResult(result);
  };

  return (
    <div>
      <button onClick={handleResult}>Show Result</button>
    </div>
  );
}

export default App;