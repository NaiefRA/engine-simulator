import { useEffect, useState } from "react";
import { calculateTurbojetParameters } from "./math/turboJetSolver";
import ReactPlotly from "react-plotly.js";
const Plot = ReactPlotly.default || ReactPlotly;
function App() {
  const Cp = 1005;
  const gamma = 1.4;
  const R = 287;
  const Qr = 42e6; // J/kg
  const T_inf = 288;

  const [mach, setMach] = useState(0.75);
  const [m_dot_a, setM_dot_a] = useState(74.83);
  const [pi_c, setPi_c] = useState(15);
  const [To4, setTo4] = useState(1389);

  const results = calculateTurbojetParameters(
    Cp,
    Qr,
    gamma,
    R,
    mach,
    m_dot_a,
    pi_c,
    T_inf,
    To4,
  );
  console.log(results);

  return (
    <div
      style={{
        display: "flex",
        gap: "200px",
        padding: "20px",
      }}
    >
      {/* controls panel */}
      <div
        style={{
          width: "350px",
          padding: "20px",
          borderRadius: "8px",
          height: "fit-content",
        }}
      >
        <h2
          style={{ display: "block", fontWeight: "bold", marginBottom: "20px" }}
        >
          Controls
        </h2>
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Mach Number: {mach}
          </label>
          <input
            type="range"
            min="0"
            max="5"
            step="0.05"
            value={mach}
            onChange={(e) => setMach(parseFloat(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Mass Flow Rate: {m_dot_a}
          </label>
          <input
            type="range"
            min="0"
            max="200"
            step="0.5"
            value={m_dot_a}
            onChange={(e) => setM_dot_a(parseFloat(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Compression Ratio: {pi_c}
          </label>
          <input
            type="range"
            min="0"
            max="20"
            step="0.1"
            value={pi_c}
            onChange={(e) => setPi_c(parseFloat(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Turbine Inlet Temperature (To4): {To4}
          </label>
          <input
            type="range"
            min={T_inf}
            max="2500"
            step="2"
            value={To4}
            onChange={(e) => setTo4(parseFloat(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>
      </div>

      {/* Output Displays */}
      <div style={{ flexGrow: 1 }}>
        <h2>Performance Output</h2>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          <div
            style={{
              border: "1px solid gray",
              borderRadius: "8px",
              padding: "10px",
            }}
          >
            <Plot
              data={[
                {
                  x: ["Total Thrust"],
                  y: [results.thrust / 1000],
                  type: "bar",
                  marker: { color: "#8b5cf6" },
                  width: [0.4],
                },
              ]}
              layout={{
                title: "Thrust Output",
                yaxis: { title: "Force (kN)" },
                width: 300,
                height: 350,
              }}
              config={{ displayModeBar: false }}
            />
          </div>

          <div
            style={{
              border: "1px solid gray",
              borderRadius: "8px",
              padding: "10px",
            }}
          >
            <Plot
              data={[
                {
                  x: ["Thermal", "Propulsive", "Total"],
                  y: [
                    results.efficiencyThermal,
                    results.efficiencyPropulsive,
                    results.efficiencyTotal,
                  ],
                  type: "bar",
                  marker: { color: ["orange", "blue", "green"] },
                },
              ]}
              layout={{
                title: "Efficiencies",
                yaxis: { title: "Percentage (%)", range: [0, 1] },
                width: 400,
                height: 350,
              }}
            />
          </div>

          <div
            style={{
              border: "1px solid gray",
              borderRadius: "8px",
              padding: "10px",
            }}
          >
            <Plot
              data={[
                {
                  x: ["1", "2", "3", "4", "5", "6"],
                  y: results.stagnationTemperatures,
                  type: "scatter",
                  mode: "lines+markers",
                  marker: { color: "red" },
                },
              ]}
              layout={{
                template: "plotly_dark",
                width: 600,
                height: 350,
                title: { text: "Stagnation Temperature Distribution" },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
