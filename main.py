from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import engine, session
import database_models
from models import Product


app = FastAPI()


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# CREATE DATABASE TABLES
# ============================================================

database_models.Base.metadata.create_all(bind=engine)


# ============================================================
# ROOT
# ============================================================

@app.get("/")
def greet():
    return "welcome to Tracker"


# ============================================================
# DEFAULT PRODUCTS
# ============================================================

products = [
    Product(id=1, name="Laptop", description="High performance laptop for programming and work", price=75000, quantity=10),

    Product(id=2, name="Smartphone", description="Android smartphone with 5G support", price=35000, quantity=25),

    Product(id=3, name="Denim Jacket", description="Stylish blue denim jacket", price=2500, quantity=40),

    Product(id=4, name="Running Shoes", description="Comfortable sports shoes for daily running", price=4500, quantity=30),

    Product(id=5, name="Office Chair", description="Ergonomic chair for office and study", price=12000, quantity=15),

    Product(id=6, name="Microwave Oven", description="Compact microwave oven for home use", price=8500, quantity=12),

    Product(id=7, name="Python Programming Book", description="Complete guide to Python programming", price=799, quantity=50),

    Product(id=8, name="Coffee Powder", description="Premium roasted coffee powder", price=450, quantity=100),

    Product(id=9, name="Cricket Bat", description="Professional grade English willow cricket bat", price=8000, quantity=20),

    Product(id=10, name="Gaming Controller", description="Wireless controller for PC and console gaming", price=5500, quantity=18),

    Product(id=11, name="Face Moisturizer", description="Hydrating moisturizer for daily skincare", price=650, quantity=60),

    Product(id=12, name="Notebook", description="A4 ruled notebook with 200 pages", price=150, quantity=100)
]


# ============================================================
# DATABASE DEPENDENCY
# ============================================================

def get_db():
    db = session()

    try:
        yield db

    finally:
        db.close()


# ============================================================
# INITIAL DATABASE DATA
# ============================================================

def init_db():
    db = session()

    try:
        count = db.query(database_models.Product).count()

        if count == 0:
            for product in products:
                db.add(
                    database_models.Product(
                        **product.model_dump()
                    )
                )

            db.commit()

    finally:
        db.close()


init_db()


# ============================================================
# GET ALL PRODUCTS
# Supports: /products
# Supports: /products?search=laptop
# ============================================================

@app.get("/products")
def get_all_products(
    search: str = "",
    db: Session = Depends(get_db)
):
    query = db.query(database_models.Product)

    if search:
        query = query.filter(
            database_models.Product.name.ilike(f"%{search}%")
            |
            database_models.Product.description.ilike(f"%{search}%")
        )

    return query.all()


# ============================================================
# GET PRODUCT BY ID
# ============================================================

@app.get("/products/{product_id}")
def get_product_by_id(
    product_id: int,
    db: Session = Depends(get_db)
):
    product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == product_id)
        .first()
    )

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return product


# ============================================================
# CREATE PRODUCT
# ============================================================

@app.post("/products")
def create_product(
    product: Product,
    db: Session = Depends(get_db)
):
    new_product = database_models.Product(
        name=product.name,
        description=product.description,
        price=product.price,
        quantity=product.quantity
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product


# ============================================================
# UPDATE PRODUCT
# ============================================================

@app.put("/products/{product_id}")
def update_product(
    product_id: int,
    product: Product,
    db: Session = Depends(get_db)
):
    db_product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == product_id)
        .first()
    )

    if not db_product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db_product.name = product.name
    db_product.description = product.description
    db_product.price = product.price
    db_product.quantity = product.quantity

    db.commit()
    db.refresh(db_product)

    return db_product


# ============================================================
# DELETE PRODUCT
# ============================================================

@app.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db)
):
    db_product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == product_id)
        .first()
    )

    if not db_product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db.delete(db_product)
    db.commit()

    return {
        "message": "Product deleted successfully"
    }