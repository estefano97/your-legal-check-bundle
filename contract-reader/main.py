import fitz
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import FAISS

# 1. Get raw text from the Fair-Work-Act PDF
def read_pdf(path_pdf):
    doc = fitz.open(path_pdf)
    text = ""
    for page in doc:
        text += page.get_text()
    return text

# 2. SPlit the text into chunks to process better later
def text_splitter(text):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )
    return splitter.split_text(text)

# 3. creating the vector database using FAISS
def create_vectorstore(chunks):
    embeddings = OpenAIEmbeddings()  # Be sure to have your OPENAI_API_KEY set in env variables
    vectorstore = FAISS.from_texts(chunks, embedding=embeddings)
    vectorstore.save_local("fair_work_act")  # Save the vectorstore locally
    return vectorstore

# MAIN
if __name__ == "__main__":

    print("-------------------------------------------")
    print("🚀 Creating embeddings for Fair Work Act...")
    print("-------------------------------------------")

    raw_pdf_text = read_pdf("./src/Fair-Work-Act.pdf")
    chunks = text_splitter(raw_pdf_text)
    store = create_vectorstore(chunks)

    print("✅ Embeddings created and saved with FAISS.")
