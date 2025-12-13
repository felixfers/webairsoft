from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routes import auth, members, events, blog

# Crear tablas en la base de datos
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Airsoft Club API", version="1.0.0")

# Configurar CORS (para conectar con frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(auth.router)
app.include_router(members.router)
app.include_router(events.router)
app.include_router(blog.router)

@app.get("/")
def read_root():
    return {"message": "Bienvenido a la API del Club de Airsoft"}