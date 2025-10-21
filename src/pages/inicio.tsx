import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
  IonCard,
} from "@ionic/react";
import { calculator, repeat } from "ionicons/icons";

const Inicio: React.FC = () => {
  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar color="primary">
          <IonTitle>CombinatoriaApp</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="card" style={{ textAlign: "center" }}>
          <h1>Bienvenido</h1>
          <p>
            Explora y aprende sobre los modelos de <b>Combinatoria</b> de forma
            práctica y visual.
          </p>
          <p>
            Puedes resolver ejercicios interactivos sobre{" "}
            <b>Variaciones</b> y <b>Permutaciones</b>.
          </p>
          <p>Usa las pestañas inferiores o selecciona un tema para empezar 👇</p>
        </div>

        <div className="menu-cards">
          <IonCard
            button
            href="/variaciones"
            className="mini-card"
          >
            <IonIcon icon={calculator} className="icono" />
            <h3>Variaciones</h3>
            <p>
              Aprende cómo cambia el orden cuando los elementos se eligen sin
              repetirse.
            </p>
          </IonCard>

          <IonCard
            button
            href="/permutaciones"
            className="mini-card"
          >
            <IonIcon icon={repeat} className="icono" />
            <h3>Permutaciones</h3>
            <p>
              Descubre cuántas formas distintas existen para ordenar objetos
              iguales o diferentes.
            </p>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Inicio;
