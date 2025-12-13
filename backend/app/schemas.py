# Qué debes aprender: Pydantic, validación de datos
from pydantic import BaseModel, EmailStr
from datetime import date, datetime
from typing import Optional

# Esquemas para usuarios
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Esquemas para miembros
class MemberBase(BaseModel):
    name: str
    role: str
    status: str = "active"

class MemberCreate(MemberBase):
    photo_url: Optional[str] = None
    join_date: date
    bio: Optional[str] = None

class Member(MemberBase):
    id: int
    photo_url: Optional[str]
    join_date: date
    bio: Optional[str]
    user_id: Optional[int]
    
    class Config:
        from_attributes = True

# Esquemas para eventos
class EventBase(BaseModel):
    title: str
    date: date
    location: str

class EventCreate(EventBase):
    description: Optional[str] = None
    photo_url: Optional[str] = None

class Event(EventBase):
    id: int
    description: Optional[str]
    photo_url: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

# Esquemas para autenticación
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# Esquemas para blog posts
class BlogPostBase(BaseModel):
    title: str
    content: str
    is_published: bool = True

class BlogPostCreate(BlogPostBase):
    pass

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    is_published: Optional[bool] = None

class BlogPost(BlogPostBase):
    id: int
    created_at: datetime
    author_id: int
    
    class Config:
        from_attributes = True