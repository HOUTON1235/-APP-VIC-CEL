from pydantic import BaseModel, Field, field_validator
from typing import Optional


class LivroBase(BaseModel):
    titulo: str = Field(..., min_length=1, max_length=200, description="Título do livro")
    autor: str = Field(..., min_length=1, max_length=150, description="Nome do autor")
    ano: int = Field(..., ge=1, le=2100, description="Ano de publicação")
    categoria: str = Field(..., min_length=1, max_length=100, description="Categoria/gênero")

    @field_validator("titulo", "autor", "categoria")
    @classmethod
    def strip_strings(cls, v: str) -> str:
        return v.strip()


class LivroCriar(LivroBase):
    pass


class LivroAtualizar(BaseModel):
    titulo: Optional[str] = Field(None, min_length=1, max_length=200)
    autor: Optional[str] = Field(None, min_length=1, max_length=150)
    ano: Optional[int] = Field(None, ge=1, le=2100)
    categoria: Optional[str] = Field(None, min_length=1, max_length=100)

    @field_validator("titulo", "autor", "categoria")
    @classmethod
    def strip_strings(cls, v: Optional[str]) -> Optional[str]:
        return v.strip() if v is not None else v


class LivroResposta(LivroBase):
    id: int

    model_config = {"from_attributes": True}
