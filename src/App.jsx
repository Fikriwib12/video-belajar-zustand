import Home from "./pages/Home";
import { ContextProvider } from "./contexts/contexts.jsx";

function App() {
  return (
    <ContextProvider>
      <Home />
    </ContextProvider>
  );
}

export default App;
