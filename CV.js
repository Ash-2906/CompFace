import { useNavigate } from "react-router-dom";
import "./CV.css";

export default function CV() {
  const navigate = useNavigate();

  return (
    <div className="cv-container">

      {/* Bloc gauche — Description */}
      <div className="cv-left">
        <h1 className="cv-title">Caractéristiques du Visage (CV)</h1>

        <p>
          Comparez facilement deux visages grâce à une interface simple, intuitive
          et visuellement agréable. Importez deux photos et obtenez instantanément
          une estimation visuelle de leurs caractéristiques.
        </p>

        <h3>👉 Comment l’utiliser ?</h3>
        <ul>
          <li>Importez deux images de visages.</li>
          <li>Cliquez sur <strong>Comparer</strong>.</li>
          <li>Observez la similarité, les traits mis en avant et les différences.</li>
        </ul>
      </div>

      {/* Bloc droit — Image + bouton commencer */}
      <div className="cv-right">
        <div className="cv-image-overlay">
          <button className="cv-start-btn">Commencer</button>
        </div>
      </div>

      {/* Bouton Retour */}
      <button className="cv-back" onClick={() => navigate(-1)}>
        Retour
      </button>

    </div>
  );
}
