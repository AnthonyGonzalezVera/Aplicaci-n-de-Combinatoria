import React from "react";
import {
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
} from "@ionic/react";
import { Route, Redirect } from "react-router-dom";
import { home, calculator, repeat } from "ionicons/icons";

import Inicio from "./pages/inicio";
import Variaciones from "./pages/variaciones";
import Permutaciones from "./pages/permutaciones";

const Tabs: React.FC = () => {
  return (
    <IonTabs>
      {/* === Contenedor de rutas === */}
      <IonRouterOutlet>
        <Route exact path="/inicio" component={Inicio} />
        <Route exact path="/variaciones" component={Variaciones} />
        <Route exact path="/permutaciones" component={Permutaciones} />
        <Redirect exact from="/" to="/inicio" />
      </IonRouterOutlet>

      {/* === Barra inferior === */}
      <IonTabBar slot="bottom">
        <IonTabButton tab="inicio" href="/inicio">
          <IonIcon icon={home} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>

        <IonTabButton tab="variaciones" href="/variaciones">
          <IonIcon icon={calculator} />
          <IonLabel>Variaciones</IonLabel>
        </IonTabButton>

        <IonTabButton tab="permutaciones" href="/permutaciones">
          <IonIcon icon={repeat} />
          <IonLabel>Permutaciones</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

export default Tabs;
