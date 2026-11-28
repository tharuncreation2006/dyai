
import os
from pathlib import Path
from pymongo import MongoClient
from dotenv import load_dotenv

# Load .env from the backend directory
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

MONGODB_URI = os.getenv(
    "MONGODB_URI",
    "mongodb://127.0.0.1:27017/"
)

DATABASE_NAME = os.getenv(
    "MONGODB_DATABASE",
    "dynamic_ai_chatbot"
)

# MongoDB connection
client = MongoClient(
    MONGODB_URI,
    serverSelectionTimeoutMS=30000,  # Wait up to 30 sec for database
    connectTimeoutMS=30000,          # Connection timeout
    socketTimeoutMS=60000,           # Read/write timeout
    retryWrites=True
)

db = client[DATABASE_NAME]

# Collections
users_collection = db["users"]
workspaces_collection = db["workspaces"]
chatbots_collection = db["chatbots"]
knowledge_sources_collection = db["knowledge_sources"]
conversations_collection = db["conversations"]
messages_collection = db["messages"]


def check_database_connection():
    try:
        client.admin.command("ping")
        print("MongoDB connected successfully!")
        print("Database:", DATABASE_NAME)
        return True

    except Exception as e:
        print("MongoDB connection failed!")
        print("Error:", str(e))
        return False
