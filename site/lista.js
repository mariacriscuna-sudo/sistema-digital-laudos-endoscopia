"use strict";

const formulario = document.querySelector("#filtros");
const paciente = formulario.elements.namedItem("paciente");
const tipo = formulario.elements.namedItem("tipo");
const calendario = formulario.elements.namedItem("data");
const sugestao = formulario.elements.namedItem("dataSugerida");

for (const nome of new Set(exames.map((exame) => exame.paciente))) {
  paciente.add(new Option(nome, nome));
}
for (const nome of new Set(exames.map((exame) => exame.tipo))) {
  tipo.add(new Option(nome, nome));
}
for (const data of [...new Set(exames.map((exame) => exame.data))].sort().reverse()) {
  sugestao.add(new Option(formatarData(data), data));
}

const corpo = document.querySelector("tbody");
const tabela = document.querySelector(".tabela");
const vazio = document.querySelector("#vazio");
const total = document.querySelector("#total");
const modelo = document.querySelector("#linha-exame");

function renderizarResultados(resultados) {
  corpo.replaceChildren();
  for (const exame of resultados) {
    const linha = modelo.content.cloneNode(true);
    linha.querySelector("th").textContent = exame.paciente;
    linha.querySelector("[data-tipo]").textContent = exame.tipo;
    linha.querySelector("[data-medico]").textContent = exame.medico;
    const data = linha.querySelector("time");
    data.dateTime = exame.data;
    data.textContent = formatarData(exame.data);
    const link = linha.querySelector("a");
    link.href = "laudo.html?" + new URLSearchParams({ id: exame.id });
    link.setAttribute("aria-label", "Ver laudo de " + exame.paciente);
    corpo.append(linha);
  }
  total.textContent = resultados.length;
  tabela.hidden = resultados.length === 0;
  vazio.hidden = resultados.length > 0;
}

sugestao.addEventListener("change", () => { calendario.value = ""; });
calendario.addEventListener("change", () => { sugestao.value = ""; });
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const data = calendario.value || sugestao.value;
  renderizarResultados(exames.filter((exame) =>
    (!paciente.value || paciente.value === exame.paciente)
    && (!tipo.value || tipo.value === exame.tipo)
    && (!data || data === exame.data)
  ));
});
formulario.addEventListener("reset", () => renderizarResultados(exames));
renderizarResultados(exames);
formulario.hidden = false;
document.querySelector(".resultados").hidden = false;
