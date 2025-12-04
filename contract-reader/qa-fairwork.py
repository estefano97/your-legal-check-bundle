from langchain.vectorstores import FAISS
from langchain.embeddings import OpenAIEmbeddings
from langchain.chains import RetrievalQA
from langchain.chat_models import ChatOpenAI

# create a vectorstore instance
embeddings = OpenAIEmbeddings()
vectorstore = FAISS.load_local("vectorstore_pdf", embeddings, allow_dangerous_deserialization=True)

# QA chain
qa = RetrievalQA.from_chain_type(
    llm=ChatOpenAI(),
    retriever=vectorstore.as_retriever()
)

answer = qa.run("what is the notice period for more than 3 years service ?")
print(answer)
