import os
from functools import lru_cache

from dotenv import load_dotenv

load_dotenv()


class Settings:
    supabase_url: str
    supabase_service_role_key: str
    openai_api_key: str
    openai_model: str

    def __init__(self) -> None:
        self.supabase_url = os.environ.get("SUPABASE_URL", "").strip()
        self.supabase_service_role_key = os.environ.get(
            "SUPABASE_SERVICE_ROLE_KEY", ""
        ).strip()
        self.openai_api_key = os.environ.get("OPENAI_API_KEY", "").strip()
        self.openai_model = os.environ.get("OPENAI_MODEL", "gpt-4o-mini").strip()

    def validate_supabase(self) -> None:
        if not self.supabase_url:
            raise RuntimeError("SUPABASE_URL environment variable is not set.")
        if not self.supabase_service_role_key:
            raise RuntimeError(
                "SUPABASE_SERVICE_ROLE_KEY environment variable is not set."
            )

    def validate_openai(self) -> None:
        if not self.openai_api_key:
            raise RuntimeError("OPENAI_API_KEY environment variable is not set.")


@lru_cache
def get_settings() -> Settings:
    return Settings()
