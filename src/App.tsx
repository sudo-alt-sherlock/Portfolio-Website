import { lazy, Suspense, useState } from "react";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
import BeyondTerminal from "./components/BeyondTerminal";
import { LoadingProvider } from "./context/LoadingProvider";

const App = () => {
  const [showBeyond, setShowBeyond] = useState(false);

  return (
    <>
      <LoadingProvider>
        <Suspense>
          <MainContainer onOpenBeyond={() => setShowBeyond(true)}>
            <Suspense>
              <CharacterModel />
            </Suspense>
          </MainContainer>
        </Suspense>
        {showBeyond && <BeyondTerminal onBack={() => setShowBeyond(false)} />}
      </LoadingProvider>
    </>
  );
};

export default App;
