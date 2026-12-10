import sqlite3
import os
from pathlib import Path

DB_PATH = Path(__file__).parent / "biblioteca.db"


def get_connection():
    """Retorna uma conexão com o banco SQLite com Row Factory configurada."""
    conn = sqlite3.connect(str(DB_PATH))
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    """Cria as tabelas e popula dados iniciais se o banco estiver vazio."""
    conn = get_connection()
    try:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS livros (
                id        INTEGER PRIMARY KEY AUTOINCREMENT,
                titulo    TEXT    NOT NULL,
                autor     TEXT    NOT NULL,
                ano       INTEGER NOT NULL,
                categoria TEXT    NOT NULL
            )
        """)
        conn.commit()

        # Banco inicia vazio — dados são inseridos pelo aplicativo ou pela API
    finally:
        conn.close()
