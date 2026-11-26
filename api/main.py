import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from database import init_db
from routes.livros import router as livros_router

load_dotenv()

app = FastAPI(
    title="API Biblioteca — IFMA Timon",
    description="CRUD completo de livros para o trabalho prático de Vitória e Marcelo.",
    version="1.0.0",
)

# ─────────────────────────────────────────────
# CORS — permite que o app Expo acesse a API
# ─────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # Em produção, restringir ao domínio do app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─────────────────────────────────────────────
# Rotas
# ─────────────────────────────────────────────
app.include_router(livros_router)


@app.get("/", tags=["Status"])
def status():
    return {
        "status": "online",
        "mensagem": "API Biblioteca IFMA Timon está funcionando.",
        "docs": "/docs",
    }


# ─────────────────────────────────────────────
# Inicialização
# ─────────────────────────────────────────────
@app.on_event("startup")
def startup():
    init_db()


if __name__ == "__main__":
    import uvicorn

    host = os.getenv("API_HOST", "0.0.0.0")
    port = int(os.getenv("API_PORT", "8000"))
    uvicorn.run("main:app", host=host, port=port, reload=True)
