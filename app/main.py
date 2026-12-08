import os
import re
from contextlib import asynccontextmanager
from datetime import date
from pathlib import Path
from typing import Annotated
from urllib.parse import urlencode

from bson import ObjectId
from fastapi import FastAPI, Form, Request
from fastapi.responses import FileResponse, HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pymongo import MongoClient

BASE = Path(__file__).parent
TIPOS = ("Endoscopia", "Colonoscopia", "CPRE")
PACIENTES = tuple(f"Paciente Fictício {n:03}" for n in range(1, 7))
MEDICOS = ("Médico Fictício 01", "Médico Fictício 02")
PERFIS = ("Secretaria", "Médico")
LAUDO = (
    "Registro fictício criado para demonstrar a consulta e a impressão. "
    "Este texto simulado não descreve achados clínicos."
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    with MongoClient(os.environ["MONGO_URI"], serverSelectionTimeoutMS=5000) as client:
        exames = client["endoscopia_demo"]["exames"]
        for indice, tipo in enumerate(TIPOS):
            exames.update_one(
                {"_id": ObjectId(f"{indice + 1:024x}")},
                {"$setOnInsert": {
                    "paciente": PACIENTES[indice],
                    "medico": MEDICOS[indice % len(MEDICOS)],
                    "tipo": tipo,
                    "data": date(2026, 10, 15 + indice).isoformat(),
                    "laudo": LAUDO,
                }},
                upsert=True,
            )
        app.state.exames = exames
        yield


app = FastAPI(lifespan=lifespan)
app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")
templates = Jinja2Templates(directory=BASE / "templates")


@app.middleware("http")
async def evitar_cache_de_paginas(request: Request, call_next):
    resposta = await call_next(request)
    if request.url.path == "/" or request.url.path.startswith("/exames"):
        resposta.headers["Cache-Control"] = "no-store"
    return resposta


@app.get("/sw.js", include_in_schema=False)
def service_worker():
    return FileResponse(
        BASE / "static" / "sw.js",
        media_type="text/javascript",
        headers={"Cache-Control": "no-cache"},
    )


def perfil_exibido(perfil: str) -> str:
    return perfil if perfil in PERFIS else PERFIS[0]


def tela(request: Request, template: str, perfil: str, status: int = 200, **dados):
    return templates.TemplateResponse(
        request, template,
        {"perfil": perfil_exibido(perfil), "perfis": PERFIS, "tipos": TIPOS, **dados},
        status_code=status,
    )


@app.get("/", response_class=HTMLResponse)
def lista(
    request: Request, paciente: str = "", data: str = "", tipo: str = "",
    perfil: str = "", data_sugerida: str = "",
):
    colecao = request.app.state.exames
    datas = sorted(colecao.distinct("data"), reverse=True)
    paciente = paciente.strip()
    filtros = {}
    if paciente in PACIENTES:
        filtros["paciente"] = paciente
    elif paciente:
        # Compatibilidade com links de busca por nome parcial.
        filtros["paciente"] = {"$regex": re.escape(paciente[:100]), "$options": "i"}
    if data:
        filtros["data"] = data
    elif data_sugerida in datas:
        filtros["data"] = data_sugerida
    if tipo:
        filtros["tipo"] = tipo
    exames = list(colecao.find(filtros).sort([("data", -1), ("_id", -1)]))
    return tela(
        request, "lista.html", perfil, exames=exames, pacientes=PACIENTES,
        busca=paciente, data=data, datas=datas, data_sugerida=data_sugerida if not data else "",
        tipo=tipo,
    )


def formulario(request: Request, perfil: str, valores: dict, erro: str = "", status: int = 200):
    return tela(
        request, "novo.html", perfil, status,
        pacientes=PACIENTES, medicos=MEDICOS, valores=valores, erro=erro,
    )


@app.get("/exames/novo", response_class=HTMLResponse)
def novo(request: Request, perfil: str = ""):
    return formulario(request, perfil, {})


@app.post("/exames", response_class=HTMLResponse)
def cadastrar(
    request: Request,
    paciente: Annotated[str, Form()] = "",
    tipo: Annotated[str, Form()] = "",
    data: Annotated[str, Form()] = "",
    medico: Annotated[str, Form()] = "",
    perfil: Annotated[str, Form()] = "",
):
    valores = {"paciente": paciente, "tipo": tipo, "data": data, "medico": medico}
    try:
        data_valida = date.fromisoformat(data).isoformat() == data
    except ValueError:
        data_valida = False
    if paciente not in PACIENTES or tipo not in TIPOS or medico not in MEDICOS or not data_valida:
        return formulario(request, perfil, valores, "Selecione opções fictícias do catálogo e uma data válida.", 422)
    exame_id = request.app.state.exames.insert_one({**valores, "laudo": LAUDO}).inserted_id
    return RedirectResponse(
        f"/exames/{exame_id}?{urlencode({'perfil': perfil_exibido(perfil)})}", status_code=303
    )


@app.get("/exames/{exame_id}", response_class=HTMLResponse)
@app.get("/exames/{exame_id}/segunda-via", response_class=HTMLResponse)
def laudo(request: Request, exame_id: str, perfil: str = ""):
    exame = None
    if ObjectId.is_valid(exame_id):
        exame = request.app.state.exames.find_one({"_id": ObjectId(exame_id)})
    if exame is None:
        return tela(request, "erro.html", perfil, 404)
    return tela(
        request, "laudo.html", perfil, exame=exame,
        segunda_via=request.url.path.endswith("/segunda-via"),
    )
