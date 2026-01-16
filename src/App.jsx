import { useState } from "react";
import Home from "./pages/Home";
import PageLoader from "./components/PageLoader";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <PageLoader onComplete={() => setLoading(false)} />}
      {!loading && <Home />}
    </>
  );
}

export default App;
