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
  IonSegment,
  IonSegmentButton,
  IonText,
} from "@ionic/react";
import "./permutaciones.css";

const Permutaciones: React.FC = () => {
  const [modo, setModo] = useState<"simple" | "repeticion">("simple");
  const [n, setN] = useState<number | null>(null);
  const [repeticiones, setRepeticiones] = useState<string>("");
  const [resultado, setResultado] = useState<string>("");
  const [pasos, setPasos] = useState<string[]>([]);

  // ---- FUNCIÓN FACTORIAL ----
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

  // ---- CÁLCULO PRINCIPAL ----
  const calcular = () => {
    if (n === null || n <= 0) {
      setResultado("⚠️ Ingresa un valor válido para n.");
      return;
    }

    let resultadoFinal: bigint;
    const pasosTexto: string[] = [];

    if (modo === "simple") {
      const factorialN = factorial(n);
      resultadoFinal = factorialN;
      pasosTexto.push("📘 Fórmula: P(n) = n!");
      pasosTexto.push(`🔹 Sustituyendo: P(${n}) = ${n}!`);
      pasosTexto.push(`🧮 Resultado: ${formatBigNumber(factorialN)}`);
    } else {
      if (!repeticiones.trim()) {
        setResultado("⚠️ Ingresa los valores de repetición separados por comas.");
        return;
      }

      const arr = repeticiones
        .split(",")
        .map((v) => parseInt(v.trim(), 10))
        .filter((v) => !isNaN(v) && v > 0);

      if (arr.length === 0) {
        setResultado("⚠️ Los valores de repetición no son válidos.");
        return;
      }

      const factorialN = factorial(n);
      let divisor = 1n;
      arr.forEach((val) => (divisor *= factorial(val)));
      resultadoFinal = factorialN / divisor;

      pasosTexto.push("📘 Fórmula: P = n! / (a! · b! · c!...)");
      pasosTexto.push(`🔹 Sustituyendo: P(${n}) = ${n}! / (${arr.join("! · ")}!)`);
      pasosTexto.push(`🧮 Se calculan los factoriales individuales.`);
      pasosTexto.push(`✅ Resultado: ${formatBigNumber(resultadoFinal)}`);
    }

    setResultado(`✅ Permutaciones = ${formatBigNumber(resultadoFinal)}`);
    setPasos(pasosTexto);
  };

  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar color="primary">
          <IonTitle>Permutaciones</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="card">
          <h2>Ejercicios de Permutaciones</h2>
          <p>
            Calcula el número de permutaciones posibles según el tipo de modelo.
          </p>

          {/* ==== SELECCIÓN DE MODO ==== */}
          <IonSegment
            value={modo}
            onIonChange={(e) =>
              setModo(e.detail.value as "simple" | "repeticion")
            }
          >
            <IonSegmentButton value="simple">
              <IonText>🧮 Ordinaria</IonText>
            </IonSegmentButton>
            <IonSegmentButton value="repeticion">
              <IonText>🔁 Con repetición</IonText>
            </IonSegmentButton>
          </IonSegment>

          {/* ==== INPUTS ==== */}
          <IonItem className="input-item">
            <IonLabel position="stacked">Valor de n</IonLabel>
            <IonInput
              type="number"
              placeholder="Ejemplo: 6"
              value={n ?? ""}
              onIonChange={(e) => setN(parseInt(e.detail.value!, 10) || 0)}
            ></IonInput>
          </IonItem>

          {modo === "repeticion" && (
            <IonItem className="input-item">
              <IonLabel position="stacked">
                Repeticiones (ej: 2,2,1)
              </IonLabel>
              <IonInput
                placeholder="Ejemplo: 2,2,1"
                value={repeticiones}
                onIonChange={(e) => setRepeticiones(e.detail.value!)}
              ></IonInput>
            </IonItem>
          )}

          <IonButton expand="block" color="success" onClick={calcular}>
            Calcular
          </IonButton>

          {/* ==== RESULTADO ==== */}
          {resultado && (
            <div className="resultado">
              <h3>Resultado:</h3>
              <p>{resultado}</p>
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

export default Permutaciones;
