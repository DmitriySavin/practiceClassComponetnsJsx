import "./App.css";
import stickers from "./stikers.json";
import  StickerLIst  from "./components/stickers/StickersList";
import { GlobalStyle } from "./components/GlobalStyle";

function App() {
  return (
    <>
      <StickerLIst stickers={stickers}  />
      <GlobalStyle />
    </>
  );
}

export default App;
