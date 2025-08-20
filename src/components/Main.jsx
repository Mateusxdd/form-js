import "../CSS/main.css";
import imgFundo from "../assets/imgFundo.svg";
import { Button } from "react-bootstrap";
function Main() {
  return (
    <div>
      <main>
        <div className="Fundo-f">
          <div className="Cabecalho">
            <h1>Comunique. Colabore. Crie.</h1>
            <p>WeDo oferece um jeito eficaz de gerenciar seus projetos</p>
            <Button variant="dark">Dark</Button>
          </div>
          <div>
            <img id="img-fundo" src={imgFundo} alt="" />
          </div>
        </div>
      </main>
    </div>
  );
}
export default Main;
