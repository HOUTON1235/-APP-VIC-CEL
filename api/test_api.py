"""
Testes automatizados da API Biblioteca.
Execute com: python test_api.py
"""
import urllib.request
import urllib.error
import json
import sys

BASE = "http://localhost:8000"


def req(method, path, data=None):
    url = BASE + path
    body = json.dumps(data, ensure_ascii=False).encode("utf-8") if data else None
    headers = {"Content-Type": "application/json"} if body else {}
    r = urllib.request.Request(url, data=body, method=method, headers=headers)
    try:
        with urllib.request.urlopen(r) as resp:
            if resp.status == 204:
                return resp.status, None
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode("utf-8"))


def assert_eq(label, got, expected):
    if got == expected:
        print(f"  [OK] {label}: {got}")
    else:
        print(f"  [FALHA] {label}: esperado={expected}, obtido={got}")
        sys.exit(1)


def run_tests():
    erros = []

    print("\n=== TESTES DA API BIBLIOTECA ===\n")

    # ── GET / ─────────────────────────────────────────────────
    print("1. GET / — status da API")
    status, body = req("GET", "/")
    assert_eq("status HTTP", status, 200)
    assert_eq("campo status", body.get("status"), "online")

    # ── GET /livros/ ──────────────────────────────────────────
    print("\n2. GET /livros/ — listagem")
    status, body = req("GET", "/livros/")
    assert_eq("status HTTP", status, 200)
    print(f"  [OK] Total de livros: {len(body)}")
    total_inicial = len(body)

    # ── GET /livros/1 ─────────────────────────────────────────
    print("\n3. GET /livros/1 — consulta individual")
    status, body = req("GET", "/livros/1")
    assert_eq("status HTTP", status, 200)
    assert_eq("id", body.get("id"), 1)
    print(f"  [OK] titulo: {body.get('titulo')}")

    # ── GET /livros/999 (404) ─────────────────────────────────
    print("\n4. GET /livros/999 — livro inexistente")
    status, body = req("GET", "/livros/999")
    assert_eq("status HTTP (deve ser 404)", status, 404)
    print(f"  [OK] detail: {body.get('detail')}")

    # ── POST /livros/ ─────────────────────────────────────────
    print("\n5. POST /livros/ — cadastro")
    novo_livro = {
        "titulo": "Teste Automatizado",
        "autor": "Autor Teste",
        "ano": 2024,
        "categoria": "Tecnologia",
    }
    status, body = req("POST", "/livros/", novo_livro)
    assert_eq("status HTTP (deve ser 201)", status, 201)
    novo_id = body.get("id")
    assert_eq("titulo", body.get("titulo"), "Teste Automatizado")
    assert_eq("autor", body.get("autor"), "Autor Teste")
    print(f"  [OK] id gerado: {novo_id}")

    # ── PUT /livros/{id} ──────────────────────────────────────
    print(f"\n6. PUT /livros/{novo_id} — atualização completa")
    put_data = {
        "titulo": "Teste Atualizado PUT",
        "autor": "Autor Teste",
        "ano": 2024,
        "categoria": "Ciência",
    }
    status, body = req("PUT", f"/livros/{novo_id}", put_data)
    assert_eq("status HTTP", status, 200)
    assert_eq("titulo atualizado", body.get("titulo"), "Teste Atualizado PUT")
    assert_eq("categoria atualizada", body.get("categoria"), "Ciência")

    # ── PATCH /livros/{id} ────────────────────────────────────
    print(f"\n7. PATCH /livros/{novo_id} — atualização parcial")
    patch_data = {"ano": 2025}
    status, body = req("PATCH", f"/livros/{novo_id}", patch_data)
    assert_eq("status HTTP", status, 200)
    assert_eq("ano atualizado", body.get("ano"), 2025)
    assert_eq("titulo preservado", body.get("titulo"), "Teste Atualizado PUT")

    # ── DELETE /livros/{id} ───────────────────────────────────
    print(f"\n8. DELETE /livros/{novo_id} — exclusão")
    status, body = req("DELETE", f"/livros/{novo_id}")
    assert_eq("status HTTP (deve ser 204)", status, 204)

    # ── Confirma exclusão ─────────────────────────────────────
    print(f"\n9. GET /livros/{novo_id} após DELETE — confirma 404")
    status, body = req("GET", f"/livros/{novo_id}")
    assert_eq("status HTTP (deve ser 404)", status, 404)

    # ── Validação POST inválido ───────────────────────────────
    print("\n10. POST /livros/ — dados inválidos (ano negativo)")
    invalido = {"titulo": "X", "autor": "Y", "ano": -5, "categoria": "Z"}
    status, body = req("POST", "/livros/", invalido)
    assert_eq("status HTTP (deve ser 422)", status, 422)
    print(f"  [OK] Validação rejeitou corretamente")

    # ── Lista final ───────────────────────────────────────────
    print("\n11. GET /livros/ — contagem final")
    status, body = req("GET", "/livros/")
    assert_eq("status HTTP", status, 200)
    # Após criar e deletar exatamente 1 livro, o total deve ser o mesmo
    assert_eq("total retornou ao inicial apos criar e deletar", len(body), total_inicial)

    print("\n=== TODOS OS TESTES PASSARAM ===\n")


if __name__ == "__main__":
    run_tests()
