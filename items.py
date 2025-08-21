from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import schemas, model, database

router = APIRouter()

@router.post("/items/", response_model=schemas.Item)
def create_item(
    item: schemas.ItemCreate,
    db: Session = Depends(database.get_db)
):
    # For now, use owner_id=1 (later we connect with login user)
    db_item = model.Item(
        name=item.name,
        description=item.description,
        owner_id=1
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
