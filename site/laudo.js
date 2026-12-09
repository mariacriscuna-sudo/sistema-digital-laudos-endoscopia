"use strict";

const parametros = new URLSearchParams(window.location.search);
const exame = exames.find((item) => item.id === parametros.get("id"));
const titulo = document.querySelector("#titulo");

if (!exame) {
  titulo.textContent = "Exame não encontrado";
} else {
  const segundaVia = parametros.get("via") === "2";
  titulo.textContent = segundaVia ? "Segunda via do laudo" : "Laudo demonstrativo";
  document.title = titulo.textContent + " | Laudos de Endoscopia";
  document.querySelector("#tipo").textContent = exame.tipo;
  document.querySelector("#paciente").textContent = exame.paciente;
  document.querySelector("#medico").textContent = exame.medico;
  document.querySelector("#texto-laudo").textContent = textoLaudo;
  const data = document.querySelector("#data");
  data.textContent = formatarData(exame.data);
  data.dateTime = exame.data;
  if (exame.tipo === "Endoscopia") {
    document.querySelector("#imagem-laudo").append(document.querySelector("#figura-endoscopia").content.cloneNode(true));
  }

  const urlLaudo = "laudo.html?" + new URLSearchParams({ id: exame.id });
  if (segundaVia) {
    const voltar = document.querySelector(".voltar");
    voltar.href = urlLaudo;
    voltar.textContent = "← Voltar ao laudo";
    document.querySelector("#acoes-segunda-via").hidden = false;
    document.querySelector(".dica-impressao").hidden = false;
    document.querySelector("#imprimir").addEventListener("click", () => window.print());
    document.querySelector("#enviar-pdf").addEventListener("click", () => {
      document.querySelector("#aviso-envio-pdf").textContent =
        "Demonstração: nenhum PDF foi enviado. O botão exibe apenas esta mensagem.";
    });
  } else {
    const link = document.querySelector("#segunda-via");
    link.href = urlLaudo + "&via=2";
    link.hidden = false;
  }
  document.querySelector(".laudo").hidden = false;
}
