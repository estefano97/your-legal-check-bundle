from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import PyPDFLoader
from langchain_community.chat_models import ChatOpenAI
import json, os, tempfile
from fastapi.middleware.cors import CORSMiddleware
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

# os.environ["OPENAI_API_KEY"] = "ENV VAR HERE"  # Set your OpenAI API key here or set as a env variable


app = FastAPI()
# Define allowed origins (you can set "*" to allow all)
origins = [
    "*",  # Allow all origins
    "http://localhost:5173",  # Vite
    "http://127.0.0.1:5173",
    # "https://your-domain.com",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # or ["*"] to allow all
    allow_credentials=True,
    allow_methods=["*"],     # ["GET", "POST", ...] if you want to restrict them
    allow_headers=["*"],     # ["Authorization", "Content-Type", ...]
)

# Initialize embeddings and FAISS only once
@app.on_event("startup")
def load_faiss():
    app.state.embeddings = OpenAIEmbeddings()
    app.state.vectorstore = FAISS.load_local(
        "fair_work_act",
        app.state.embeddings,
        allow_dangerous_deserialization=True
    )

@app.post("/analyze")
async def analyze_pdf(file: UploadFile = File(...)):
    # Save the file to a temporary file
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    # Load PDF content
    loader = PyPDFLoader(tmp_path)
    pages = loader.load()
    texts = [page.page_content for page in pages]

    # Split the content into clauses
    splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100)
    clauses = splitter.create_documents(texts)

    # Retrieve legal context for each clause
    vectorstore = app.state.vectorstore
    def retrieve_legal_contexts(clause, k=3):
        return "\n".join([doc.page_content for doc in vectorstore.similarity_search(clause, k=k)])

    # Limit to 10 clauses to reduce tokens
    pairs = [(c.page_content, retrieve_legal_contexts(c.page_content)) for c in clauses[:10]]
    prompt = build_prompt(pairs)
    print(prompt)  # For debugging
    # Call GPT-4o
    llm = ChatOpenAI(model="gpt-4o", temperature=0.0)
    response = llm.invoke(prompt)

    try:
        raw = response.content.strip()
        # Clean triple quotes like markdown if present
        if raw.startswith("```json"):
            raw = raw.removeprefix("```json").removesuffix("```").strip()
        elif raw.startswith("```"):
            raw = raw.removeprefix("```").removesuffix("```").strip()
        return JSONResponse(content=json.loads(raw))
    except Exception as e:
        print("⚠️ Error parsing JSON:", e)
        return JSONResponse(content={"error": "Invalid JSON", "raw_response": response.content})

@app.post("/hello")
async def hello():
    return {"message": "Hello, worldww!"}

# Build the legal analysis prompt
def build_prompt(pairs):
    base = """
You are an AI legal assistant specialized in Australian employment law.

Given the contract clauses and related legal context, analyze the contract and return a JSON in this format:

{
    "general_advice": string,
    "salary_base_career": "amazing|good|average|not_bad|bad|horrible|not_clear",
    "review_advice": [ {"risk": float, "advice": string}, ... ],
    "illegal_clauses": [ {"clause": string, "reason": string}, ... ],
    "employment_type": "full_time|part_time|casual|contractor|not_clear",
    "termination_notice": "1_week|2_weeks|4_weeks|not_clear",
    "employee": string,
    "employer": string,
}

Be precise. Respond only with the JSON.

--- CONTRACT ANALYSIS ---
"""
    for i, (clause, legal) in enumerate(pairs):
        base += f"\n\nClause {i+1}:\n{clause}\nLegal Context:\n{legal}"
    return base
