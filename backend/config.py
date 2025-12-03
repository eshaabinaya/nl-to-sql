# backend/config.py
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DB_HOST: str
    DB_PORT: int
    DB_NAME: str
    DB_USER: str
    DB_PASSWORD: str

    LLM_MODEL: str = "gpt-4"
    OPENAI_API_KEY: str = ""

    class Config:
        env_file = ".env"   # Make sure this points to the file at project root

settings = Settings()

