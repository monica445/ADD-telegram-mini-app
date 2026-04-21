import { useEffect } from "react";

function App() {
  useEffect(() => {
    const tg = window.Telegram.WebApp;

    tg.ready(); // required

    console.log("User:", tg.initDataUnsafe?.user);
  }, []);

  return (
    <div>
      <h1>Mini Shop App</h1>
    </div>
  );
}

export default App;