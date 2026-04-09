from fastapi import FastAPI

app=FastAPI(
    title="This is my project setup only",
    description="this is my first project in fastapi",
    version="1.0.0"

)

@app.get("/")
def home():
    return{
        "id":1,
        "name":"Kusuma"
    }