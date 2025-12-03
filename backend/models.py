"""
Pydantic models for request/response validation
"""

from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any


class QueryRequest(BaseModel):
    """Request model for natural language query"""
    natural_query: str = Field(
        ..., 
        min_length=1, 
        max_length=500,
        description="Natural language query in English"
    )
    
    class Config:
        json_schema_extra = {
            "example": {
                "natural_query": "Show me total sales by product category"
            }
        }


class QueryResponse(BaseModel):
    """Response model for query execution"""
    success: bool
    generated_sql: Optional[str] = None
    results: Optional[List[Dict[str, Any]]] = None
    row_count: int = 0
    execution_time: Optional[str] = None
    error: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "generated_sql": "SELECT * FROM orders LIMIT 10",
                "results": [{"order_id": "123", "status": "delivered"}],
                "row_count": 10,
                "execution_time": "0.45s",
                "error": None
            }
        }


class SchemaResponse(BaseModel):
    """Response model for schema information"""
    tables: Dict[str, List[str]]


class HealthResponse(BaseModel):
    """Response model for health check"""
    api: str
    database: str
    llm_configured: bool