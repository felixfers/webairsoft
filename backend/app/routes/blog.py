from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/blog", tags=["blog"])

@router.get("/", response_model=list[schemas.BlogPost])
def read_blog_posts(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    posts = crud.get_blog_posts(db, skip=skip, limit=limit)
    return posts

@router.post("/", response_model=schemas.BlogPost)
def create_blog_post(post: schemas.BlogPostCreate, db: Session = Depends(get_db)):
    # Necesitarás autenticación para obtener author_id
    return crud.create_blog_post(db=db, blog_post=post, author_id=1)  # Temporal: author_id=1