import Logo from "./assets/logo.svg";

import "./App.css";

import { Button } from "./components/Button";
import { Input } from "./components/Input";
import { PokeCard } from "./components/PokeCard";
import { LoadingSpinner } from "./components/LoadingSpinner";

function App() {
  return (
    <div className="pk-app">
      <img src={Logo} className="pk-app__logo" alt="logo" />
      <Input placeholder="Name oder ID">
        <Button>Suchen</Button>
      </Input>
      <div className="pk-app__list">
        <PokeCard pokeId={25} />
      </div>
      <LoadingSpinner className="pk-app__loading" />
    </div>
  );
}

export default App;
