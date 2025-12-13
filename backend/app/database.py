# Qué debes aprender: Conexión a bases de datos, SQLAlchemy
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# URL de conexión a PostgreSQL (se configurará en Docker)
SQLALCHEMY_DATABASE_URL = "postgresql://user:password@db:5432/airsoft_db"

# Crear motor de conexión
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# Crear sesión local
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base para modelos
Base = declarative_base()

# Dependencia para obtener sesión de BD
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()