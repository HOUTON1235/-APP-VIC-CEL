from fastapi import APIRouter, HTTPException, status
from typing import List

from database import get_connection
from schemas import LivroCriar, LivroAtualizar, LivroResposta

router = APIRouter(prefix="/livros", tags=["Livros"])


def _row_to_dict(row) -> dict:
    return dict(row)


# ─────────────────────────────────────────────
# GET /livros  — lista todos os livros
# ─────────────────────────────────────────────
@router.get("/", response_model=List[LivroResposta])
def listar_livros():
    conn = get_connection()
    try:
        rows = conn.execute(
            "SELECT id, titulo, autor, ano, categoria FROM livros ORDER BY id"
        ).fetchall()
        return [_row_to_dict(r) for r in rows]
    finally:
        conn.close()


# ─────────────────────────────────────────────
# GET /livros/{id}  — busca livro por ID
# ─────────────────────────────────────────────
@router.get("/{livro_id}", response_model=LivroResposta)
def buscar_livro(livro_id: int):
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT id, titulo, autor, ano, categoria FROM livros WHERE id = ?",
            (livro_id,),
        ).fetchone()
        if row is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Livro com id {livro_id} não encontrado.",
            )
        return _row_to_dict(row)
    finally:
        conn.close()


# ─────────────────────────────────────────────
# POST /livros  — cria novo livro
# ─────────────────────────────────────────────
@router.post("/", response_model=LivroResposta, status_code=status.HTTP_201_CREATED)
def criar_livro(livro: LivroCriar):
    conn = get_connection()
    try:
        cursor = conn.execute(
            "INSERT INTO livros (titulo, autor, ano, categoria) VALUES (?, ?, ?, ?)",
            (livro.titulo, livro.autor, livro.ano, livro.categoria),
        )
        conn.commit()
        novo_id = cursor.lastrowid
        row = conn.execute(
            "SELECT id, titulo, autor, ano, categoria FROM livros WHERE id = ?",
            (novo_id,),
        ).fetchone()
        return _row_to_dict(row)
    finally:
        conn.close()


# ─────────────────────────────────────────────
# PUT /livros/{id}  — substitui livro completo
# ─────────────────────────────────────────────
@router.put("/{livro_id}", response_model=LivroResposta)
def substituir_livro(livro_id: int, livro: LivroCriar):
    conn = get_connection()
    try:
        existe = conn.execute(
            "SELECT id FROM livros WHERE id = ?", (livro_id,)
        ).fetchone()
        if existe is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Livro com id {livro_id} não encontrado.",
            )
        conn.execute(
            "UPDATE livros SET titulo=?, autor=?, ano=?, categoria=? WHERE id=?",
            (livro.titulo, livro.autor, livro.ano, livro.categoria, livro_id),
        )
        conn.commit()
        row = conn.execute(
            "SELECT id, titulo, autor, ano, categoria FROM livros WHERE id = ?",
            (livro_id,),
        ).fetchone()
        return _row_to_dict(row)
    finally:
        conn.close()


# ─────────────────────────────────────────────
# PATCH /livros/{id}  — atualiza campos parciais
# ─────────────────────────────────────────────
@router.patch("/{livro_id}", response_model=LivroResposta)
def atualizar_livro(livro_id: int, livro: LivroAtualizar):
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT id, titulo, autor, ano, categoria FROM livros WHERE id = ?",
            (livro_id,),
        ).fetchone()
        if row is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Livro com id {livro_id} não encontrado.",
            )

        atual = _row_to_dict(row)
        dados = livro.model_dump(exclude_unset=True)
        atualizado = {**atual, **dados}

        conn.execute(
            "UPDATE livros SET titulo=?, autor=?, ano=?, categoria=? WHERE id=?",
            (
                atualizado["titulo"],
                atualizado["autor"],
                atualizado["ano"],
                atualizado["categoria"],
                livro_id,
            ),
        )
        conn.commit()
        return atualizado
    finally:
        conn.close()


# ─────────────────────────────────────────────
# DELETE /livros/{id}  — remove livro
# ─────────────────────────────────────────────
@router.delete("/{livro_id}", status_code=status.HTTP_204_NO_CONTENT)
def deletar_livro(livro_id: int):
    conn = get_connection()
    try:
        existe = conn.execute(
            "SELECT id FROM livros WHERE id = ?", (livro_id,)
        ).fetchone()
        if existe is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Livro com id {livro_id} não encontrado.",
            )
        conn.execute("DELETE FROM livros WHERE id = ?", (livro_id,))
        conn.commit()
    finally:
        conn.close()
