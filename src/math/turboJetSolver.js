const calc_f = (Cp, Qr, To3, To4) => {
  return (Cp * (To4 - To3)) / (Qr - Cp * To4);
};

export const calculateTurbojetParameters = (
  Cp,
  Qr,
  gamma,
  R,
  M_inf,
  m_dot_a,
  pi_c,
  T_inf,
  To4,
) => {
  const theta_inf = 1 + 0.5 * (gamma - 1) * M_inf * M_inf;
  const theta_b = To4 / T_inf;
  const tau_c = pi_c ** ((gamma - 1) / gamma);
  const tau_b = theta_b / (tau_c * theta_inf);

  // finding stagnation temperatures at each point
  const To1 = theta_inf * T_inf;
  const To2 = To1;
  const To3 = tau_c * To2;

  const f = calc_f(Cp, Qr, To3, To4);
  const To5 = To4 - (To3 - To2) / (1 + f);
  const Te = tau_b * T_inf;

  // calculating exit velocity
  const u_e = Math.sqrt(2 * Cp * (To5 - Te));

  const u_inf = M_inf * Math.sqrt(gamma * R * T_inf);

  // Toe = To6 calculation
  const M_e = u_e / Math.sqrt(gamma * R * Te);
  const To6 = (1 + 0.5 * (gamma - 1) * M_e * M_e) * Te;

  // thrust calculation
  const T = m_dot_a * ((1 + f) * u_e - u_inf);
  const specific_thrust = T / m_dot_a;
  const TSFC = f / specific_thrust;

  // efficiencies

  // thermal efficiency = Change in KE of air/mf*Qr
  const thermal_efficiency = (0.5 * (u_e ** 2 - u_inf ** 2)) / (f * Qr);
  const propulsive_efficiency = 2 / (u_e / u_inf + 1);

  const total_efficiency = thermal_efficiency * propulsive_efficiency;

  const stagnation_temps = [To1, To2, To3, To4, To5, To6];

  return {
    thrust: T,
    specificThrust: specific_thrust,
    tsfc: TSFC,
    efficiencyThermal: thermal_efficiency,
    efficiencyPropulsive: propulsive_efficiency,
    efficiencyTotal: total_efficiency,
    stagnationTemperatures: stagnation_temps,
  };
};
