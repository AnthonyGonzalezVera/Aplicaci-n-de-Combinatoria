import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonItem,
  IonLabel,
} from "@ionic/react";
import "./variaciones.css";

const Variaciones: React.FC = () => {
  const [n, setN] = useState<number | null>(null);
  const [k, setK] = useState<number | null>(null);
  const [resultado, setResultado] = useState<string>("");
  const [pasos, setPasos] = useState<string[]>([]);
  const [formato, setFormato] = useState<string>("");

  // ---- FUNCIONES ----
  const factorial = (num: number): bigint => {
    let res = 1n;
    for (let i = 1n; i <= BigInt(num); i++) res *= i;
    return res;
  };

  const formatBigNumber = (num: bigint): string => {
    const str = num.toString();
    if (str.length > 12) {
      const abreviado = str.slice(0, 12);
      return `${abreviado}... (${str.length} dígitos)`;
    }
    return Number(str).toLocaleString("es-ES");
  };

  const calcularVariaciones = () => {
    if (n === null || k === null) {
      setResultado("⚠️ Por favor, ingresa ambos valores.");
      return;
    }

    if (k > n) {
      setResultado("⚠️ El valor de k no puede ser mayor que n.");
      return;
    }

    const factorialN = factorial(n);
    const factorialNK = factorial(n - k);
    const resultadoFinal = factorialN / factorialNK;

    const pasosTexto = [
      "📘 Fórmula: V(n, k) = n! / (n - k)!",
      `🔹 Sustituyendo: V(${n}, ${k}) = ${n}! / (${n}-${k})!`,
      `🧮 Se calcula ${n}! y ${(n - k)}!`,
      `✅ Resultado: ${formatBigNumber(resultadoFinal)}`,
    ];

    setFormato(`V(${n}, ${k}) = ${formatBigNumber(resultadoFinal)}`);
    setPasos(pasosTexto);
    setResultado("✅ Cálculo completado correctamente.");
  };

  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar color="primary">
          <IonTitle>Variaciones</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="card">
          <h2>Ejercicios de Variaciones</h2>
          <p>
            Calcula el número de formas posibles de ordenar <b>k</b> elementos
            tomados de un conjunto de <b>n</b> elementos.
          </p>

          {/* ---- FORMULARIO ---- */}
          <IonItem className="input-item">
            <IonLabel position="stacked">Valor de n</IonLabel>
            <IonInput
              type="number"
              placeholder="Ejemplo: 5"
              value={n ?? ""}
              onIonChange={(e) => setN(parseInt(e.detail.value!, 10) || 0)}
            ></IonInput>
          </IonItem>

          <IonItem className="input-item">
            <IonLabel position="stacked">Valor de k</IonLabel>
            <IonInput
              type="number"
              placeholder="Ejemplo: 3"
              value={k ?? ""}
              onIonChange={(e) => setK(parseInt(e.detail.value!, 10) || 0)}
            ></IonInput>
          </IonItem>

          <IonButton expand="block" color="success" onClick={calcularVariaciones}>
            Calcular
          </IonButton>

          {/* ---- RESULTADO ---- */}
          {resultado && (
            <div className="resultado">
              <h3>Resultado:</h3>
              <p>{resultado}</p>
              <h4>{formato}</h4>
              <div className="pasos">
                {pasos.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Variaciones;
