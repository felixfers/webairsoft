from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import crud, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/members", tags=["members"])

@router.get("/", response_model=List[schemas.Member])
def read_members(skip: int = 0, limit: int = 100, status: str = None, db: Session = Depends(get_db)):
    members = crud.get_members(db, skip=skip, limit=limit, status=status)
    return members

@router.get("/{member_id}", response_model=schemas.Member)
def read_member(member_id: int, db: Session = Depends(get_db)):
    db_member = crud.get_member(db, member_id=member_id)
    if db_member is None:
        raise HTTPException(status_code=404, detail="Member not found")
    return db_member

@router.post("/", response_model=schemas.Member)
def create_member(
    member: schemas.MemberCreate,
    db: Session = Depends(get_db),
    current_user: schemas.User = Depends(auth.get_current_active_admin)
):
    return crud.create_member(db=db, member=member)