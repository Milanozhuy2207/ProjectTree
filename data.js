window.UI_TEXT = {
  vi: {
    docTitle: "Sơ đồ Lộ trình 84 Buổi (v2.0): Fullstack Web & AI Engineer",
    rootTitle: "Fullstack Web & AI Engineer",
    rootSubtitle: "Lộ trình 84 buổi (v2.0) • Git/GitHub từ Buổi 1 • PostgreSQL + pgvector • Test & Deploy sớm",
    paceLabel: "Kế hoạch thời gian:",
    paceOptions: {
      2: "2 buổi/tuần",
      3: "3 buổi/tuần",
      4: "4 buổi/tuần"
    },
    paceSummary: (w1, m1, wt, mt) =>
      `Chặng 1 (42 buổi): ~${w1} tuần (~${m1} tháng)  •  Toàn khóa (84 buổi): ~${wt} tuần (~${mt} tháng)`,
    cornerNote: "Bấm vào từng mục để xem buổi học",
    btnFeedback: "Góp ý",
    btnPrint: "🖨️ PDF",
    footerLegend:
      "Mục tiêu Chặng 1 (Buổi 42): Tự xây dựng Web chạy thật + giải thích sâu kiến trúc  •  Chặng 2 (Buổi 43–84): Chuyên sâu AI Engineer",
    detailSessionsTitle: "Chi tiết các buổi học trong mục này",
    detailFeedbackCta: "Góp ý về mục này",
    fbModalTitle: "Phụ huynh Góp ý (Feedback)",
    fbModalSub: "Mọi nhận xét hoặc câu hỏi của Quý phụ huynh sẽ giúp lộ trình phù hợp nhất với các em.",
    lblParent: "Tên Phụ huynh *",
    phParent: "VD: Anh/Chị Tugay...",
    lblTopic: "Mục muốn góp ý",
    lblRating: "Đánh giá mức độ rõ ràng & phù hợp",
    lblMsg: "Nội dung góp ý / Câu hỏi *",
    phMsg: "Chia sẻ cảm nhận hoặc câu hỏi của Quý phụ huynh...",
    btnSubmit: "Gửi góp ý",
    fbSuccess: "Đã lưu góp ý của Quý phụ huynh!",
    fbListTitle: "Góp ý đã ghi nhận",
    btnExportCsv: "Xuất CSV",
    fbEmpty: "Chưa có góp ý nào."
  },
  en: {
    docTitle: "84-Session Roadmap Tree (v2.0): Fullstack Web & AI Engineer",
    rootTitle: "Fullstack Web & AI Engineer",
    rootSubtitle: "84-Session Roadmap (v2.0) • Git/GitHub from S1 • PostgreSQL + pgvector • Early Test & Deploy",
    paceLabel: "Time Plan:",
    paceOptions: {
      2: "2/wk",
      3: "3/wk",
      4: "4/wk"
    },
    paceSummary: (w1, m1, wt, mt) =>
      `Stage 1 (42): ~${w1} wks (~${m1} mos)  •  Full 84: ~${wt} wks (~${mt} mos)`,
    cornerNote: "Click any item to view sessions",
    btnFeedback: "Feedback",
    btnPrint: "🖨️ PDF",
    footerLegend:
      "Stage 1 Goal (Session 42): Working live website + deep technical explanation  •  Stage 2 (Sessions 43–84): AI Engineer",
    detailSessionsTitle: "Sessions included in this topic",
    detailFeedbackCta: "Give feedback on this topic",
    fbModalTitle: "Parent Feedback & Questions",
    fbModalSub: "Your comments and questions help us tailor the roadmap for your child.",
    lblParent: "Parent's Name *",
    phParent: "e.g. Mr. Tugay",
    lblTopic: "Topic",
    lblRating: "Clarity & Suitability Rating",
    lblMsg: "Feedback / Questions *",
    phMsg: "Share your thoughts or questions about the roadmap...",
    btnSubmit: "Submit Feedback",
    fbSuccess: "Thank you! Your feedback has been saved.",
    fbListTitle: "Recorded Feedback",
    btnExportCsv: "Export CSV",
    fbEmpty: "No feedback recorded yet."
  }
};

window.ROADMAP_TREE = {
  vi: [
    {
      id: "core-db",
      theme: "blue",
      icon: "🐍",
      title: "Python, Git & PostgreSQL",
      span: "Buổi 1 – 20",
      subBranches: [
        {
          title: "Python, Git & Testing",
          span: "Buổi 1 – 14",
          items: [
            {
              label: "Git, GitHub & Python Cốt lõi",
              detail: "(Git/GitHub từ Buổi 1, Biến, If/Else, Vòng lặp, Dict/JSON)",
              sessions: [
                "Buổi 1: VS Code, Python venv, Git & GitHub (init, .gitignore, commit/push), Biến & Kiểu dữ liệu",
                "Buổi 2: Cấu trúc rẽ nhánh if/elif/else, kiểm tra đầu vào & thói quen commit mỗi buổi",
                "Buổi 3: Vòng lặp for/while, List Comprehension & tạo nhánh (Git branch)",
                "Buổi 4: List & Tuple + viết các bài kiểm thử nhỏ đầu tiên (assert / pytest)",
                "Buổi 5: Dictionary & Set (tư duy JSON) + unit test kiểm tra logic dữ liệu"
              ]
            },
            {
              label: "Hàm, File & Unit Test",
              detail: "(def, Type Hints, pytest, JSON/CSV, Try/Except)",
              sessions: [
                "Buổi 6: Hàm (def), Scope, Type Hints & tổ chức test case bằng pytest",
                "Buổi 7: *args, **kwargs, lambda, map/filter & xử lý chuỗi nâng cao",
                "Buổi 8: Đọc/ghi file JSON/CSV, pip, try/except & đẩy bản CLI có test lên GitHub"
              ]
            },
            {
              label: "Lập trình OOP Thực chiến",
              detail: "(Class, Object, Đóng gói, Kế thừa, Đa hình, ABC)",
              sessions: [
                "Buổi 9: Nhập môn OOP (Class, Object, __init__, self)",
                "Buổi 10: Thuộc tính, Phương thức & Dunder methods (__str__, __repr__)",
                "Buổi 11: Tính Đóng gói, @property & viết test kiểm tra tính hợp lệ dữ liệu",
                "Buổi 12: Tính Kế thừa, Method Overriding & super()",
                "Buổi 13: Đa hình & Trừu tượng (module abc)"
              ]
            },
            {
              label: "Tái cấu trúc & Bộ Test",
              detail: "(Hệ Class sạch sẽ + bộ pytest tự động trên GitHub)",
              sessions: [
                "Buổi 14: Gom toàn bộ logic GĐ 1 thành hệ Class hoàn chỉnh kèm bộ pytest tự động trên GitHub"
              ]
            }
          ]
        },
        {
          title: "SQL & PostgreSQL",
          span: "Buổi 15 – 20",
          items: [
            {
              label: "Mô hình hóa Dữ liệu",
              detail: "(RAM vs Disk, Vì sao chọn PostgreSQL, Quan hệ 1-1 / 1-N / N-N)",
              sessions: [
                "Buổi 15: Tư duy thiết kế Database & lý do chọn PostgreSQL (chuẩn công nghiệp + hỗ trợ pgvector cho AI)",
                "Buổi 16: Thiết kế lược đồ thực thể, Khóa chính/Khóa ngoại & các mối quan hệ (1-1, 1-N, N-N)"
              ]
            },
            {
              label: "Cú pháp PostgreSQL",
              detail: "(CREATE, INSERT, SELECT, WHERE, UPDATE, GROUP BY)",
              sessions: [
                "Buổi 17: Cài đặt PostgreSQL, CREATE TABLE, INSERT, SELECT, WHERE, ORDER BY",
                "Buổi 18: UPDATE, DELETE, GROUP BY, hàm thống kê & ràng buộc dữ liệu"
              ]
            },
            {
              label: "JOIN & Tối ưu Index",
              detail: "(INNER JOIN, LEFT JOIN, truy vấn đa bảng & Index)",
              sessions: [
                "Buổi 19: Liên kết đa bảng với INNER JOIN, LEFT JOIN & tối ưu truy vấn bằng Index"
              ]
            },
            {
              label: "Python ORM & Test DB",
              detail: "(SQLAlchemy / SQLModel ánh xạ Class + kiểm thử DB)",
              sessions: [
                "Buổi 20: Kết nối Python với PostgreSQL qua SQLAlchemy / SQLModel ORM + viết integration test cho DB"
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Thói quen Kỹ sư", detail: "(GitHub + pytest)" },
        { label: "Lưu trữ chuẩn", detail: "(PostgreSQL + ORM)" }
      ]
    },
    {
      id: "fullstack-web",
      theme: "crimson",
      icon: "🌐",
      title: "Fullstack Web + AI Sớm",
      span: "Buổi 21 – 42",
      subBranches: [
        {
          title: "JS, React & Next.js",
          span: "Buổi 21–27 & 34–40",
          items: [
            {
              label: "HTML, JS (5 buổi) & Deploy sớm",
              detail: "(HTML5/Tailwind, Deploy sớm, ES6+, Mảng, DOM, Async/Fetch)",
              sessions: [
                "Buổi 21: Kiến trúc Web (HTTP/REST), HTML5/Tailwind & Deploy trang web đầu tiên lên mạng (GitHub Pages / Vercel)",
                "Buổi 22: JavaScript ES6+ (let/const, Arrow Function, Destructuring, Spread/Rest)",
                "Buổi 23: Xử lý Mảng (map, filter, find, reduce) & tư duy biến đổi dữ liệu trong JS",
                "Buổi 24: Tương tác DOM, sự kiện (Events) & xây dựng giao diện động bằng JS thuần",
                "Buổi 25: Bất đồng bộ (Promise, async/await, fetch) gọi API thật & cập nhật trang web đang chạy online"
              ]
            },
            {
              label: "TypeScript Tinh gọn",
              detail: "(Kiểu cơ bản & Interface khớp API; phần nâng cao học khi cần)",
              sessions: [
                "Buổi 26: TypeScript cốt lõi (Static Typing, Type Inference & cấu hình cơ bản)",
                "Buổi 27: Interface & Type Alias khớp 100% với dữ liệu PostgreSQL/API (phần nâng cao lồng vào lúc làm React/AI)"
              ]
            },
            {
              label: "React Cốt lõi (4 buổi)",
              detail: "(Components, Props, State, useEffect, Form & Validation)",
              sessions: [
                "Buổi 34: Nhập môn React & Next.js (App Router): Tư duy Component & JSX",
                "Buổi 35: React Props, State (useState) & truyền dữ liệu giữa các Component",
                "Buổi 36: React useEffect, gọi API FastAPI & xử lý Loading / Empty / Error",
                "Buổi 37: Form tương tác, Controlled Inputs, Validation & cập nhật UI thời gian thực"
              ]
            },
            {
              label: "Next.js, Auth & UI Pro",
              detail: "(Đăng nhập, Dynamic Routes, TS Nâng cao khi cần, Shadcn/UI)",
              sessions: [
                "Buổi 38: Giao diện Đăng nhập/Đăng ký, bảo vệ trang nội bộ & cập nhật bản Deploy Vercel",
                "Buổi 39: Dynamic Routes (/items/[id]), Responsive UI & dùng TS Generics/Unions vào code thực tế",
                "Buổi 40: Tích hợp Shadcn/UI thương mại & gắn khung dùng thử tính năng AI đầu tiên"
              ]
            }
          ]
        },
        {
          title: "FastAPI & AI đầu tiên",
          span: "Buổi 28–33 & 41–42",
          items: [
            {
              label: "FastAPI, Pydantic & Test",
              detail: "(Server FastAPI, Swagger UI, Pydantic & API TestClient)",
              sessions: [
                "Buổi 28: Khởi tạo FastAPI, Routing, Swagger UI & viết API test tự động (TestClient)",
                "Buổi 29: Validate dữ liệu đầu vào/ra bằng Pydantic (nền tảng cho AI sau này)"
              ]
            },
            {
              label: "CRUD PostgreSQL & AI Sớm",
              detail: "(Buổi 31: Gọi LLM đầu tiên + Bảo mật API Key & Giới hạn chi phí)",
              sessions: [
                "Buổi 30: Kết nối FastAPI với PostgreSQL — hoàn thiện bộ CRUD API kèm kiểm thử",
                "Buổi 31: Tích hợp tính năng AI đầu tiên (gọi API OpenAI/Gemini qua FastAPI) + Bảo mật API Key (.env), Giới hạn chi tiêu & Rate Limit"
              ]
            },
            {
              label: "Auth, RBAC & Deploy sớm",
              detail: "(JWT Auth, Phân quyền, Upload File & Deploy Backend sớm)",
              sessions: [
                "Buổi 32: Mã hóa mật khẩu, Đăng nhập bằng JWT Token & phân quyền (RBAC)",
                "Buổi 33: Cấu hình CORS, Upload ảnh/tài liệu & Deploy sớm FastAPI + PostgreSQL lên Cloud"
              ]
            },
            {
              label: "Test Toàn luồng & Bảo vệ C1",
              detail: "(Buổi 42: Web chạy thật + Học viên giải thích sâu kiến trúc)",
              sessions: [
                "Buổi 41: Kiểm thử toàn luồng (Next.js – FastAPI – PostgreSQL – AI đầu tiên) & rà soát bảo mật",
                "Buổi 42: Nghiệm thu Chặng 1: Demo website chạy thật + Học viên thuyết trình & giải thích sâu cách xây dựng từng tầng"
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Mục tiêu Chặng 1", detail: "(Web thật + AI sớm)" },
        { label: "Hiểu bản chất", detail: "(Tự giải thích sâu)" }
      ]
    },
    {
      id: "ai-engineer",
      theme: "green",
      icon: "🤖",
      title: "AI Engineer & MLOps",
      span: "Buổi 43 – 84",
      subBranches: [
        {
          title: "ML & Deep Learning",
          span: "Buổi 43 – 64",
          items: [
            {
              label: "Data & Toán cho AI",
              detail: "(NumPy, Pandas, EDA, Matplotlib, Linear Algebra)",
              sessions: [
                "Buổi 43: Tính toán Ma trận NumPy (nền tảng của Embeddings)",
                "Buổi 44: Xử lý dữ liệu với Pandas (Missing Values, GroupBy, Merge)",
                "Buổi 45: Phân tích dữ liệu khám phá (EDA) với Matplotlib & Seaborn",
                "Buổi 46: Toán trực quan qua code (Dot Product, Cosine Similarity, Gradient Descent)"
              ]
            },
            {
              label: "Machine Learning",
              detail: "(Scikit-learn, XGBoost, K-Means, PCA, Joblib → Web)",
              sessions: [
                "Buổi 47–49: Tư duy ML (Train/Val/Test), Hồi quy Tuyến tính & Logistic",
                "Buổi 50–51: Random Forest & XGBoost / LightGBM",
                "Buổi 52–53: K-Means, PCA, Confusion Matrix, F1-Score & Pipeline",
                "Buổi 54: Xuất model joblib, tạo API FastAPI có test & cập nhật lên Web đang chạy"
              ]
            },
            {
              label: "PyTorch & Vision",
              detail: "(Neural Net, CNN, ResNet, YOLOv8/v11)",
              sessions: [
                "Buổi 55–57: Mạng Nơ-ron (MLP), PyTorch Autograd & Training Loop (nn.Module, Adam)",
                "Buổi 58–59: Thị giác máy tính CNN, Transfer Learning & nhận diện vật thể YOLOv8/v11"
              ]
            },
            {
              label: "NLP & Tích hợp Web",
              detail: "(Transformer, Hugging Face, PhoBERT → Web App)",
              sessions: [
                "Buổi 60–61: Tokenization, Embeddings & cơ chế Transformer Self-Attention",
                "Buổi 62–63: Hugging Face transformers & Fine-tune PhoBERT / RoBERTa",
                "Buổi 64: Đưa tính năng Upload ảnh YOLO & phân tích bình luận lên Web + kiểm thử"
              ]
            }
          ]
        },
        {
          title: "GenAI, pgvector & MLOps",
          span: "Buổi 65 – 84",
          items: [
            {
              label: "LLM Chuyên sâu & pgvector RAG",
              detail: "(Prompting, Structured JSON, PostgreSQL pgvector, Hybrid RAG)",
              sessions: [
                "Buổi 65–66: Nguyên lý sâu LLM (Tokens, Context), Few-shot, CoT & Pydantic Structured Outputs",
                "Buổi 67: Embeddings & lưu Vector trực tiếp trên PostgreSQL (pgvector)",
                "Buổi 68–69: Cắt đoạn tài liệu (Chunking), Hybrid Search (SQL + Vector), Re-ranking & Trích dẫn"
              ]
            },
            {
              label: "LangChain & AI Agents",
              detail: "(LCEL, Chat Memory trên PostgreSQL, Tools, ReAct, LangGraph)",
              sessions: [
                "Buổi 70–71: LangChain LCEL & lưu lịch sử hội thoại dài hạn vào PostgreSQL",
                "Buổi 72–73: Function Calling, Tool Use (truy vấn PostgreSQL/API) & ReAct Agents",
                "Buổi 74: Điều phối hệ thống Đa tác tử (Multi-Agent) với LangGraph"
              ]
            },
            {
              label: "RAGAS, Local LLM & Stream",
              detail: "(Chống ảo giác RAGAS, Ollama/LoRA, SSE Streaming, Voice)",
              sessions: [
                "Buổi 75: Đánh giá RAG/Agent (RAGAS) & kiểm soát chống ảo giác (Hallucination)",
                "Buổi 76: Chạy Local LLM nội bộ (Ollama: Llama/Qwen) & khái niệm LoRA/QLoRA",
                "Buổi 77–78: Streaming từng chữ (SSE) & AI Đa phương thức (Văn bản, Ảnh, Giọng nói)"
              ]
            },
            {
              label: "MLOps & Tốt nghiệp",
              detail: "(Docker, Semantic Cache, Prompt Security, CI/CD & Cloud)",
              sessions: [
                "Buổi 79–80: Docker & docker-compose, Semantic Caching, Background Tasks & theo dõi Token",
                "Buổi 81–82: Hoàn thiện lõi AI (RAG + Agents) & giao diện tương tác trên Next.js",
                "Buổi 83–84: Chống Prompt Injection, CI/CD trên GitHub, Deploy Cloud & Portfolio"
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Hạ tầng đồng nhất", detail: "(PostgreSQL + pgvector)" },
        { label: "Đầu ra Toàn khóa", detail: "(Cloud AI + Portfolio)" }
      ]
    }
  ],
  en: [
    {
      id: "core-db",
      theme: "blue",
      icon: "🐍",
      title: "Python, Git & PostgreSQL",
      span: "Sessions 1 – 20",
      subBranches: [
        {
          title: "Python, Git & Testing",
          span: "Sessions 1 – 14",
          items: [
            {
              label: "Git, GitHub & Core Python",
              detail: "(Git/GitHub from S1, Variables, Loops, Dict/JSON, First Tests)",
              sessions: [
                "Session 1: VS Code, Python venv, Git & GitHub (init, .gitignore, first commit/push), Variables & Types",
                "Session 2: Conditionals (if/elif/else), input validation & daily Git commit workflow",
                "Session 3: Loops (for/while), List Comprehensions & Git branches",
                "Session 4: Lists & Tuples + writing first small tests (assert / pytest)",
                "Session 5: Dictionaries & Sets (JSON mindset) + unit tests for data logic"
              ]
            },
            {
              label: "Functions, Files & pytest",
              detail: "(def, Type Hints, pytest suite, JSON/CSV, Try/Except)",
              sessions: [
                "Session 6: Functions, Scope, Type Hints & structured pytest test cases",
                "Session 7: *args, **kwargs, lambda, map/filter & String processing",
                "Session 8: JSON/CSV Files, pip, try/except & pushing tested CLI to GitHub"
              ]
            },
            {
              label: "OOP Practice",
              detail: "(Class, Object, Encapsulation, Inheritance, Polymorphism, ABC)",
              sessions: [
                "Session 9: Intro to OOP (Class, Object, __init__, self)",
                "Session 10: Attributes, Methods & Dunder methods (__str__, __repr__)",
                "Session 11: Encapsulation, @property & unit tests for data integrity",
                "Session 12: Inheritance, Overriding & super()",
                "Session 13: Polymorphism & Abstraction (abc)"
              ]
            },
            {
              label: "Refactor & Test Suite",
              detail: "(Clean Class architecture + automated pytest on GitHub)",
              sessions: [
                "Session 14: Refactor Phase 1 logic into clean OOP Classes with automated pytest suite on GitHub"
              ]
            }
          ]
        },
        {
          title: "SQL & PostgreSQL",
          span: "Sessions 15 – 20",
          items: [
            {
              label: "Data Modeling",
              detail: "(RAM vs Disk, Why PostgreSQL, 1-1 / 1-N / N-N Relations)",
              sessions: [
                "Session 15: Database design thinking & why PostgreSQL (transferable SQL + future pgvector support)",
                "Session 16: Entity-Relationship Modeling (Primary/Foreign Keys, 1-1, 1-N, N-N)"
              ]
            },
            {
              label: "Core PostgreSQL",
              detail: "(CREATE, INSERT, SELECT, WHERE, UPDATE, GROUP BY)",
              sessions: [
                "Session 17: PostgreSQL setup, CREATE TABLE, INSERT, SELECT, WHERE, ORDER BY",
                "Session 18: UPDATE, DELETE, GROUP BY, aggregates & table constraints"
              ]
            },
            {
              label: "JOINs & Indexing",
              detail: "(INNER JOIN, LEFT JOIN, Multi-table Queries & Indexes)",
              sessions: [
                "Session 19: Multi-table INNER JOIN, LEFT JOIN & query optimization with Indexes"
              ]
            },
            {
              label: "Python ORM & DB Tests",
              detail: "(SQLAlchemy / SQLModel ORM + PostgreSQL integration tests)",
              sessions: [
                "Session 20: Connect Python to PostgreSQL via SQLAlchemy / SQLModel ORM + DB integration tests"
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Dev Habits", detail: "(GitHub + pytest)" },
        { label: "Database", detail: "(PostgreSQL + ORM)" }
      ]
    },
    {
      id: "fullstack-web",
      theme: "crimson",
      icon: "🌐",
      title: "Fullstack Web + Early AI",
      span: "Sessions 21 – 42",
      subBranches: [
        {
          title: "JS, React & Next.js",
          span: "Sessions 21–27 & 34–40",
          items: [
            {
              label: "HTML, JS (5 S.) & Early Deploy",
              detail: "(HTML5/Tailwind, Live Early Deploy, ES6+, DOM, Async/Fetch)",
              sessions: [
                "Session 21: Web Architecture (HTTP/REST), HTML5/Tailwind & First Live Deploy (GitHub Pages / Vercel)",
                "Session 22: Modern JavaScript ES6+ (let/const, Arrow Functions, Destructuring, Spread/Rest)",
                "Session 23: JS Arrays (map, filter, find, reduce) & data transformations",
                "Session 24: DOM Manipulation, Events & interactive vanilla JS UI",
                "Session 25: Async JS (Promises, async/await, fetch) calling real APIs & updating live site"
              ]
            },
            {
              label: "Lean TypeScript",
              detail: "(Core Types & API Interfaces; advanced TS taught when needed)",
              sessions: [
                "Session 26: Lean TypeScript Basics (Static Typing, Type Inference & project config)",
                "Session 27: Interfaces & Type Aliases matching PostgreSQL/API contracts (advanced TS introduced later as needed)"
              ]
            },
            {
              label: "React Core (4 Sessions)",
              detail: "(Components, Props, State, useEffect, Interactive Forms)",
              sessions: [
                "Session 34: React & Next.js (App Router) foundations: Thinking in Components & JSX",
                "Session 35: React Props, State (useState) & clean component composition",
                "Session 36: React useEffect, fetching FastAPI & Loading / Empty / Error states",
                "Session 37: React Forms, Controlled Inputs, Validation & real-time UI updates"
              ]
            },
            {
              label: "Next.js, Auth & Pro UI",
              detail: "(Auth Flow, Dynamic Routes, Practical TS, Shadcn/UI)",
              sessions: [
                "Session 38: Login/Register UI, protected routes & live Vercel deployment update",
                "Session 39: Dynamic Routes (/items/[id]), Responsive UI & practical TS Generics/Unions",
                "Session 40: Commercial UI polish with Shadcn/UI + connecting First AI widget"
              ]
            }
          ]
        },
        {
          title: "FastAPI & First AI",
          span: "Sessions 28–33 & 41–42",
          items: [
            {
              label: "FastAPI, Pydantic & Tests",
              detail: "(Server Setup, Swagger UI, Pydantic & API TestClient)",
              sessions: [
                "Session 28: FastAPI Server, Routing, Swagger UI & automated API tests (TestClient)",
                "Session 29: Input/Output validation with Pydantic schemas"
              ]
            },
            {
              label: "PostgreSQL CRUD & First AI",
              detail: "(S31: First LLM Call + API Key Safety & Spending Limits)",
              sessions: [
                "Session 30: Connect FastAPI to PostgreSQL — complete tested CRUD endpoints",
                "Session 31: First AI Feature (OpenAI/Gemini call via FastAPI) + API Key Safety (.env), Spending Limits & Rate Limiting"
              ]
            },
            {
              label: "Auth, RBAC & Early Cloud",
              detail: "(JWT Auth, RBAC, File Uploads & Early Backend Deploy)",
              sessions: [
                "Session 32: Password Hashing, JWT Authentication & Role-Based Access (RBAC)",
                "Session 33: CORS, File Uploads & Early Live Backend Deploy (FastAPI + PostgreSQL on Cloud)"
              ]
            },
            {
              label: "E2E Test & Stage 1 Demo",
              detail: "(S42: Working Live Site + Deep Technical Walkthrough)",
              sessions: [
                "Session 41: Full End-to-End Testing (Next.js – FastAPI – PostgreSQL – First AI) & security check",
                "Session 42: Stage 1 Goal: Live working website + Student Deep-Dive Walkthrough explaining how every layer works"
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Stage 1 Goal", detail: "(Live Web + First AI)" },
        { label: "True Mastery", detail: "(Deep Explanation)" }
      ]
    },
    {
      id: "ai-engineer",
      theme: "green",
      icon: "🤖",
      title: "AI Engineer & MLOps",
      span: "Sessions 43 – 84",
      subBranches: [
        {
          title: "ML & Deep Learning",
          span: "Sessions 43 – 64",
          items: [
            {
              label: "Data & Visual Math",
              detail: "(NumPy, Pandas, EDA, Matplotlib, Linear Algebra)",
              sessions: [
                "Session 43: Matrix & Vector math with NumPy (foundation for Embeddings)",
                "Session 44: Data cleaning & wrangling with Pandas (Missing Values, GroupBy, Merges)",
                "Session 45: Exploratory Data Analysis (EDA) charts with Matplotlib & Seaborn",
                "Session 46: Visual Math via code (Dot Product, Cosine Similarity, Gradient Descent)"
              ]
            },
            {
              label: "Machine Learning",
              detail: "(Scikit-learn, XGBoost, K-Means, PCA, Joblib → Web)",
              sessions: [
                "Sessions 47–49: ML Mindset (Train/Val/Test), Linear & Logistic Regression",
                "Sessions 50–51: Decision Trees, Random Forest & XGBoost / LightGBM",
                "Sessions 52–53: K-Means, PCA, Confusion Matrix, F1-Score & Scikit-learn Pipelines",
                "Session 54: Export joblib model, add tested FastAPI endpoint & ship to live Next.js app"
              ]
            },
            {
              label: "PyTorch & Vision",
              detail: "(Neural Nets, CNN, ResNet, YOLOv8/v11)",
              sessions: [
                "Sessions 55–57: Neural Nets (MLP), PyTorch Autograd & Training Loop (nn.Module, Adam)",
                "Sessions 58–59: Computer Vision CNN, Transfer Learning & real-time YOLOv8/v11"
              ]
            },
            {
              label: "NLP & Web Sync",
              detail: "(Transformers, Hugging Face, PhoBERT/RoBERTa → Web)",
              sessions: [
                "Sessions 60–61: Tokenization, Embeddings & Transformer Self-Attention",
                "Sessions 62–63: Hugging Face transformers & Fine-tuning PhoBERT / RoBERTa",
                "Session 64: Integrate Image YOLO & Sentiment Analysis live into Web + tests"
              ]
            }
          ]
        },
        {
          title: "GenAI, pgvector & MLOps",
          span: "Sessions 65 – 84",
          items: [
            {
              label: "Deep LLMs & pgvector RAG",
              detail: "(Prompting, Structured JSON, PostgreSQL pgvector, Hybrid RAG)",
              sessions: [
                "Sessions 65–66: Deep LLM internals (Tokens, Context), Few-shot, CoT & Pydantic Structured Outputs",
                "Session 67: Embeddings & Vector Storage directly in PostgreSQL (pgvector)",
                "Sessions 68–69: Document Chunking (PDF/Word/Web), Hybrid Search (SQL + Vector), Re-ranking & Citations"
              ]
            },
            {
              label: "LangChain & AI Agents",
              detail: "(LCEL, PostgreSQL Memory, Tools, ReAct, LangGraph)",
              sessions: [
                "Sessions 70–71: LangChain LCEL & persistent Chat Memory stored in PostgreSQL",
                "Sessions 72–73: Function Calling, Tool Use (PostgreSQL/APIs) & ReAct Agents",
                "Session 74: Multi-Agent orchestration with LangGraph"
              ]
            },
            {
              label: "RAGAS, Local LLM & Stream",
              detail: "(Anti-Hallucination, Ollama/LoRA, SSE Streaming, Voice)",
              sessions: [
                "Session 75: RAG/Agent Evaluation (RAGAS) & Anti-Hallucination guardrails",
                "Session 76: Private Local LLMs (Ollama: Llama/Qwen) & LoRA/QLoRA concepts",
                "Sessions 77–78: Real-time SSE Streaming & Multimodal AI (Text, Vision, Voice)"
              ]
            },
            {
              label: "MLOps & Capstone",
              detail: "(Docker, Semantic Cache, Prompt Security, CI/CD & Cloud)",
              sessions: [
                "Sessions 79–80: Docker & docker-compose, Semantic Caching, Background Tasks & Token Dashboard",
                "Sessions 81–82: Finalize Core AI Engine (RAG + Agents) & Next.js AI Interface",
                "Sessions 83–84: Prompt Injection defense, GitHub CI/CD, Cloud Deploy & Portfolio Walkthrough"
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Unified Stack", detail: "(PostgreSQL + pgvector)" },
        { label: "Final Output", detail: "(Cloud AI + Portfolio)" }
      ]
    }
  ]
};
