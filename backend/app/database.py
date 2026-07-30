import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.orm import DeclarativeBase, sessionmaker

# Load environment variables
load_dotenv()


def _create_engine():
    database_url = os.getenv("DATABASE_URL", "").strip()

    if not database_url:
        database_url = "sqlite:///./clinic.db"

    if database_url.startswith("sqlite"):
        return create_engine(
            database_url,
            connect_args={"check_same_thread": False},
            echo=False,
            pool_pre_ping=True,
        )

    try:
        engine = create_engine(
            database_url,
            echo=False,
            pool_pre_ping=True,
        )
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return engine
    except Exception:
        fallback_url = "sqlite:///./clinic.db"
        return create_engine(
            fallback_url,
            connect_args={"check_same_thread": False},
            echo=False,
            pool_pre_ping=True,
        )


engine = _create_engine()

# Create SessionLocal
SessionLocal = sessionmaker(
    autoflush=False,
    autocommit=False,
    bind=engine,
)


# Base class for all models
class Base(DeclarativeBase):
    pass


# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()