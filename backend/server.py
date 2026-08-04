# Portfolio is a static Vite site; no backend required. Stub to keep supervisor healthy.
from fastapi import FastAPI
app = FastAPI()
@app.get("/api/health")
def health():
    return {"status": "ok", "service": "portfolio"}
