"use strict";

const exames = [
  { id: "endoscopia-001", paciente: "Paciente Fictício 001", tipo: "Endoscopia", data: "2026-10-15", medico: "Médico Fictício 01" },
  { id: "colonoscopia-002", paciente: "Paciente Fictício 002", tipo: "Colonoscopia", data: "2026-10-16", medico: "Médico Fictício 02" },
  { id: "cpre-003", paciente: "Paciente Fictício 003", tipo: "CPRE", data: "2026-10-17", medico: "Médico Fictício 01" },
];

const textoLaudo = "Registro fictício criado para demonstrar a consulta e a impressão. Este texto simulado não descreve achados clínicos.";

function formatarData(data) {
  return data.split("-").reverse().join("/");
}
