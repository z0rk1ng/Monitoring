import uuid
from typing import List
from fastapi import FastAPI, HTTPException, Depends
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy import create_engine, String, Column, JSON
from sqlalchemy.orm import declarative_base, sessionmaker, Session

# --- НАСТРОЙКА БАЗЫ ДАННЫХ SQLite ---
SQLALCHEMY_DATABASE_URL = "sqlite:///./database.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class SoftwareModel(Base):
    __tablename__ = "software_items"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    software_name = Column(String, nullable=False)
    url = Column(String, nullable=False)
    ip = Column(String, nullable=False)
    port = Column(JSON, nullable=False)


Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# --- ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ ---
app = FastAPI(title="Software Manager")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- СХЕМЫ PYDANTIC ---
class SoftwareCreate(BaseModel):
    software_name: str
    url: str
    ip: str
    port: List[int]


class SoftwareItem(SoftwareCreate):
    id: str

    class Config:
        from_attributes = True


@app.get("/", response_class=HTMLResponse)
def read_index():
    try:
        with open("index.html", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "<h3>API работает! Откройте /docs</h3>"


# --- CRUD API ---
@app.get("/api/software", response_model=List[SoftwareItem])
def get_all_software(db: Session = Depends(get_db)):
    return db.query(SoftwareModel).all()


@app.post("/api/software", response_model=SoftwareItem, status_code=201)
def create_software(item: SoftwareCreate, db: Session = Depends(get_db)):
    db_item = SoftwareModel(
        software_name=item.software_name,
        url=item.url,
        ip=item.ip,
        port=list(item.port)
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


@app.put("/api/software/{item_id}", response_model=SoftwareItem)
def update_software(item_id: uuid.UUID, updated_item: SoftwareCreate,
                    db: Session = Depends(get_db)):
    str_id = str(item_id)
    db_item = db.query(SoftwareModel).filter(SoftwareModel.id == str_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Запись не найдена")

    db_item.software_name = updated_item.software_name
    db_item.url = updated_item.url
    db_item.ip = updated_item.ip
    db_item.port = list(updated_item.port)

    db.commit()
    db.refresh(db_item)
    return db_item


@app.delete("/api/software/{item_id}", status_code=204)
def delete_software(item_id: uuid.UUID, db: Session = Depends(get_db)):
    str_id = str(item_id)
    db_item = db.query(SoftwareModel).filter(SoftwareModel.id == str_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Запись не найдена")

    db.delete(db_item)
    db.commit()
    return