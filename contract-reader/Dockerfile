# Imagen base ligera de Python
FROM python:3.11-slim

# Evita archivos .pyc y buffer en stdout
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Directorio de trabajo
WORKDIR /app

# Instalar dependencias del sistema (si luego necesitas más, las agregas aquí)
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
 && rm -rf /var/lib/apt/lists/*

# Instalar dependencias de Python necesarias para tu código
RUN pip install --no-cache-dir \
    fastapi \
    "uvicorn[standard]" \
    python-multipart \
    langchain-community \
    langchain-openai \
    langchain-text-splitters \
    faiss-cpu \
    pypdf

# Copiar el código de la app
COPY . .

# Copiar el índice FAISS (asegúrate de que exista esta carpeta en tu proyecto)
COPY fair_work_act ./fair_work_act

# Puerto donde expones FastAPI
EXPOSE 8000

CMD ["uvicorn", "contract_reader:app", "--host", "0.0.0.0", "--port", "8000"]
