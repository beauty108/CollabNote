\# 📝 CollabNote — Real-Time Collaborative Text Editor



CollabNote is a \*\*real-time collaborative document editor\*\* that allows multiple users to create, edit, and view documents simultaneously—similar to Google Docs.

It uses WebSockets to sync changes instantly and MongoDB to persist data.



---



\## 🚀 Features



\* 🔗 Generate \*\*unique document links\*\* using UUID

\* 👥 Multiple users can edit the same document in real time

\* ⚡ Instant synchronization using \*\*Socket.IO\*\*

\* 💾 Auto-save to database at regular intervals

\* 📝 Rich text editing powered by \*\*Quill.js\*\*

\* ☁️ Cloud database storage with \*\*MongoDB Atlas\*\*



---



\## 🛠️ Tech Stack



| Layer              | Technology Used   |

| ------------------ | ----------------- |

| Frontend           | React.js          |

| Backend            | Node.js + Express |

| Realtime Sync      | Socket.IO         |

| Editor             | Quill.js          |

| Database           | MongoDB Atlas     |

| ODM                | Mongoose          |

| HTTP Client        | Axios             |

| Storage (optional) | Firebase Storage  |



---



\## 📂 Project Structure



```

CollabNote/

│

├── client/                 # React Frontend

│   ├── src/

│   └── package.json

│

├── server/                 # Node.js Backend

│   ├── server.js

│   ├── Document.js

│   └── package.json

│

├── .gitignore

└── README.md

```



---



\## ⚙️ How It Works



1\. A new document ID is generated using \*\*UUID\*\* when a user opens the app.

2\. The frontend connects to the backend using \*\*Socket.IO\*\*.

3\. Users joining the same document ID enter the same "room".

4\. Any text change is broadcast to all users instantly.

5\. The document is automatically saved to \*\*MongoDB Atlas\*\*.

6\. When reopened, the saved content is loaded from the database.



---



\## 🧪 Running the Project Locally



\### 1️⃣ Clone the Repository



```

git clone https://github.com/your-username/collabnote.git

cd collabnote

```



---



\### 2️⃣ Setup Backend



```

cd server

npm install

```



Create a `.env` file inside the \*\*server\*\* folder:



```

MONGO\_URI=your\_mongodb\_connection\_string

```



Start the backend:



```

npm run dev

```



Server runs on:



```

http://localhost:3001

```



---



\### 3️⃣ Setup Frontend



Open a new terminal:



```

cd client

npm install

npm start

```



Frontend runs on:



```

http://localhost:3000

```



---



\## 🔐 Environment Variables



Create `.env` file in the \*\*server\*\* directory:



```

MONGO\_URI=your\_mongodb\_atlas\_connection\_string

```



⚠️ Never upload `.env` to GitHub.



---



\## 📸 Future Enhancements



\* 🔐 User Authentication (Login / Signup)

\* 📁 Document sharing permissions

\* 🕓 Version history tracking

\* 🌐 Full cloud deployment (Render + Vercel)

\* 📎 File/image attachments

\* 🧠 Operational Transform / CRDT optimization



---



\## 👨‍💻 Author



\*Beauty Kumari\*\*

M.Tech — Computer Science \& Engineering

National Institute of Technology, Jamshedpur



---



\## 📜 License



This project is developed for academic and learning purposes.
# collab_note
# collab_note
# CollabNote
