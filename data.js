window.UI_TEXT = {
  vi: {
    docTitle: "Sơ đồ Lộ trình 84 Buổi (v3.0): Fullstack Web & AI Engineer",
    rootTitle: "Fullstack Web & AI Engineer",
    rootSubtitle: "84 Buổi học 1-1 (8 Quý) • 1 Dự án duy nhất • PostgreSQL + pgvector • Thuật toán hàng tuần",
    paceLabel: "Nhịp 84 buổi:",
    paceOptions: {
      1: "1 buổi/tuần",
      2: "2 buổi/tuần",
      3: "3 buổi/tuần"
    },
    paceSummary: (pace) => {
      if (pace === 1) return "84 buổi + ~20 tuần nghỉ = 2 năm (8 Quý • 1 buổi/tuần)";
      if (pace === 2) return "Chặng 1 (42 buổi): ~5 tháng • Toàn khóa 84 buổi: ~10 tháng";
      return "Chặng 1 (42 buổi): ~3.5 tháng • Toàn khóa 84 buổi: ~7 tháng";
    },
    cornerNote: "Bấm vào từng mục xem buổi học & bài tập",
    btnRules: "Quy tắc & Thuật toán",
    btnFeedback: "Góp ý",
    btnPrint: "PDF",
    footerLegend:
      "Năm 1 / Q1–Q4 (Buổi 1–42): Ứng dụng Web chạy thật có người dùng • Năm 2 / Q5–Q8 (Buổi 43–84): Sản phẩm AI hoàn chỉnh, Portfolio & Phỏng vấn",
    detailSessionsTitle: "Chi tiết từng buổi học & Bài tập (Must do / Should do)",
    lessonLabel: "Nội dung buổi học",
    homeworkLabel: "Bài tập gửi sau buổi",
    algoBannerLabel: "Thuật toán song song của Quý này",
    quarterGoalLabel: "Mục tiêu chốt Quý",
    detailFeedbackCta: "Góp ý về mục này",
    rulesModalTitle: "Quy tắc Học 1-1, Thuật toán & Đánh giá Quý",
    rulesModalSub: "Áp dụng xuyên suốt 84 buổi để đảm bảo học sâu: Học lý thuyết → Xây vào dự án → Tự demo & giải thích.",
    rulesSectionTitle: "6 Quy tắc Bài tập & Học tập",
    algoSectionTitle: "Lộ trình Thuật toán & Phỏng vấn (8 Quý)",
    reviewSectionTitle: "Đánh giá cuối mỗi Quý (4 tiêu chí)",
    fbModalTitle: "Góc Phụ Huynh Góp Ý (1-1)",
    fbModalSub: "Mọi nhận xét hoặc câu hỏi của Quý phụ huynh sẽ giúp lộ trình 1-1 sát nhất với mục tiêu học tập.",
    lblParent: "Người gửi (không bắt buộc)",
    phParent: "Mặc định: Phụ huynh",
    defaultParentName: "Phụ huynh",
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
    docTitle: "84-Session Roadmap Tree (v3.0): Fullstack Web & AI Engineer",
    rootTitle: "Fullstack Web & AI Engineer",
    rootSubtitle: "84 1-on-1 Sessions (8 Quarters) • 1 Real Project • PostgreSQL + pgvector • Weekly Algorithms",
    paceLabel: "84-Session Pace:",
    paceOptions: {
      1: "1/wk",
      2: "2/wk",
      3: "3/wk"
    },
    paceSummary: (pace) => {
      if (pace === 1) return "84 sessions + ~20 free wks = 2 Years (8 Quarters • 1/wk)";
      if (pace === 2) return "Stage 1 (42): ~5 mos • Full 84 sessions: ~10 mos";
      return "Stage 1 (42): ~3.5 mos • Full 84 sessions: ~7 mos";
    },
    cornerNote: "Click any item for lessons & homework",
    btnRules: "Rules & Algo",
    btnFeedback: "Feedback",
    btnPrint: "PDF",
    footerLegend:
      "Year 1 / Q1–Q4 (Sessions 1–42): Public live Web App with real users • Year 2 / Q5–Q8 (Sessions 43–84): Complete AI Product, Portfolio & Interview Prep",
    detailSessionsTitle: "Session Details & Post-Session Homework (Must do / Should do)",
    lessonLabel: "In-Class Lesson",
    homeworkLabel: "Post-Session Homework",
    algoBannerLabel: "Parallel Algorithm Focus",
    quarterGoalLabel: "Quarter Goal",
    detailFeedbackCta: "Give feedback on this topic",
    rulesModalTitle: "1-on-1 Homework Rules, Algorithms & Quarterly Reviews",
    rulesModalSub: "Applied across all 84 sessions following the 3-step loop: Learn it → Build with it → Demo & Explain it.",
    rulesSectionTitle: "6 Agreed Homework Rules",
    algoSectionTitle: "Algorithms & Interview Practice (8 Quarters)",
    reviewSectionTitle: "Quarterly Review Gate (4 Checks)",
    fbModalTitle: "Parent Feedback & Questions (1-on-1)",
    fbModalSub: "Your comments and questions help tailor this 1-on-1 roadmap to the exact learning goals.",
    lblParent: "Your Name (optional)",
    phParent: "Default: Parent",
    defaultParentName: "Parent",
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

window.RULES_AND_ALGO = {
  vi: {
    rules: [
      { title: "1. Giao bài rõ ràng bằng văn bản", desc: "Mỗi bài tập nêu rõ mục tiêu, thời gian dự kiến và tiêu chí hoàn thành ('Done when...')." },
      { title: "2. Chia 3 mức độ", desc: "Phân rõ Must do (bắt buộc), Should do (nên làm) và Bonus (thử thách thêm) để linh hoạt theo tuần dễ/khó." },
      { title: "3. Kiểm tra đầu buổi tiếp theo", desc: "15–20 phút đầu mỗi buổi dành để chữa bài; học viên tự giải thích code của mình thành lời." },
      { title: "4. Quy tắc 30 phút khi bị kẹt", desc: "Tự thử 30 phút, ghi lại những gì đã thử rồi nhắn hỏi giáo viên (hỗ trợ ngắn giữa tuần) để không mất cả ngày vì 1 lỗi." },
      { title: "5. AI chỉ là gia sư (Tutor only)", desc: "AI chỉ được giải thích lỗi và gợi ý hướng tư duy, tuyệt đối không viết hộ code bài tập." },
      { title: "6. Điều chỉnh nhịp khi quá tải", desc: "Nếu phần Must do chưa hoàn thành 2 lần liên tiếp, giáo viên chủ động giảm tải hoặc dùng tuần dự phòng để củng cố." }
    ],
    quarters: [
      { q: "Q1 (B1–10)", goal: "Phiên bản Python có kiểm thử (pytest) trên GitHub", algo: "Mảng, chuỗi, dictionary, Big O cơ bản (1 bài Easy/tuần)" },
      { q: "Q2 (B11–20)", goal: "Dự án chạy trên PostgreSQL + bộ test hoàn chỉnh", algo: "Two pointers, stack, queue, binary search (1–2 bài Easy/tuần)" },
      { q: "Q3 (B21–31)", goal: "API chạy trên Cloud có đăng nhập & 1 tính năng AI nhỏ", algo: "Đệ quy, sắp xếp, linked list (2 bài Easy/tuần)" },
      { q: "Q4 (B32–42)", goal: "Ứng dụng Web công khai có người dùng thật", algo: "Cây (Trees), BFS & DFS (2 bài/tuần, bắt đầu Medium)" },
      { q: "Q5 (B43–53)", goal: "Dự án dữ liệu với mô hình dự đoán được đánh giá kỹ", algo: "Heap & Đồ thị (Graphs) (2 bài Medium/tuần)" },
      { q: "Q6 (B54–64)", goal: "Mô hình ảnh hoặc văn bản chạy thật trên Web App", algo: "Backtracking & Quy hoạch động (DP) (2 bài Medium/tuần)" },
      { q: "Q7 (B65–74)", goal: "Trợ lý hỏi đáp tài liệu có trích dẫn & streaming", algo: "Bài tập tổng hợp bấm giờ (1 Mock Interview/tháng)" },
      { q: "Q8 (B75–84)", goal: "Sản phẩm AI hoàn chỉnh, Portfolio & hồ sơ thực tập", algo: "Luyện phỏng vấn đầy đủ, CV & câu hỏi hành vi (Mock mỗi tuần)" }
    ],
    reviews: [
      "Build: Tự hoàn thành một tính năng nhỏ mới trong 1 buổi mà không cần trợ giúp hay AI.",
      "Explain: Tự trình bày mạch code dự án và giải thích lý do chọn giải pháp kỹ thuật.",
      "Quality: Dự án chạy ổn định, bộ test xanh và lịch sử GitHub đều đặn.",
      "Workload: Khối lượng bài tập thực tế, học viên có đủ thời gian nghỉ ngơi."
    ]
  },
  en: {
    rules: [
      { title: "1. Written Tasks", desc: "Every homework states a clear goal, expected time, and a concrete 'done when...' criterion." },
      { title: "2. Three Levels", desc: "Tasks are marked Must do, Should do, or Bonus to fit both lighter and harder topics without overload." },
      { title: "3. Checked Next Session", desc: "First 15–20 minutes go to homework review, and the student explains his code aloud." },
      { title: "4. 30-Minute Stuck Rule", desc: "Try for 30 minutes, write down what was tried, then message the teacher for brief hints instead of losing a whole day." },
      { title: "5. AI as a Tutor Only", desc: "AI may explain errors and offer hints, never write the homework solution." },
      { title: "6. Unfinished Work", desc: "If Must do is incomplete twice in a row, slow down, reduce load, or use catch-up weeks before moving on." }
    ],
    quarters: [
      { q: "Q1 (S1–10)", goal: "A tested Python version of the project on GitHub", algo: "Arrays, strings, dictionaries, basic Big O (1 easy/week)" },
      { q: "Q2 (S11–20)", goal: "The project runs on a PostgreSQL database", algo: "Two pointers, stacks, queues, binary search (1–2 easy/week)" },
      { q: "Q3 (S21–31)", goal: "A live API with login and one small AI feature", algo: "Recursion, sorting, linked lists (2 easy/week)" },
      { q: "Q4 (S32–42)", goal: "A public web app with real users", algo: "Trees, BFS & DFS (2/week, first medium ones)" },
      { q: "Q5 (S43–53)", goal: "A data project with a well-evaluated prediction model", algo: "Heaps and graphs (2 medium/week)" },
      { q: "Q6 (S54–64)", goal: "An image or text model working in the app", algo: "Backtracking and dynamic programming (2 medium/week)" },
      { q: "Q7 (S65–74)", goal: "A document assistant that answers with sources", algo: "Mixed problems against the clock (1 mock interview/month)" },
      { q: "Q8 (S75–84)", goal: "A finished AI product, portfolio and applications", algo: "Full interview practice, CV & behavioral (1 mock/topic)" }
    ],
    reviews: [
      "Build: Completes a small new task in one lesson, without help or AI.",
      "Explain: Walks through project code and justifies design choices.",
      "Quality: The project runs cleanly, tests pass, and GitHub history shows steady work.",
      "Workload: Homework hours stay realistic with enough rest."
    ]
  }
};

window.ROADMAP_TREE = {
  vi: [
    {
      id: "python-sql",
      theme: "blue",
      icon: "database-code",
      title: "Python, OOP & PostgreSQL",
      span: "Quý 1–2 • Buổi 1 – 20",
      subBranches: [
        {
          title: "Q1: Python Foundations",
          span: "Buổi 1 – 10",
          items: [
            {
              label: "Setup, Git/GitHub & Cơ bản",
              detail: "(Git/GitHub + trang đầu online, Biến, If/Else, Vòng lặp)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Buổi 1",
                  title: "Cài đặt, Git/GitHub & Trang dự án đầu tiên online",
                  lesson: "Thiết lập VS Code, Python, Git & GitHub. Tận dụng HTML/CSS đã biết để tạo trang giới thiệu dự án đầu tiên và đẩy online ngay (GitHub Pages / Vercel).",
                  homework: "Must do: Hoàn thiện trang giới thiệu dự án online kèm README trên GitHub (Done when: link mở được & có ít nhất 2 commit sạch). Should do: Viết script Python chào mừng."
                },
                {
                  num: "Buổi 2",
                  title: "Biến, Điều kiện & Kiểm tra đầu vào",
                  lesson: "Kiểu dữ liệu nguyên thủy (int, float, str, bool), toán tử logic, if / elif / else và xây dựng luật kiểm tra dữ liệu đầu vào cho dự án.",
                  homework: "Must do: Thêm 5 luật kiểm tra đầu vào (số âm, rỗng, sai định dạng) & push GitHub. Should do: Viết lại ví dụ trên lớp không nhìn tài liệu + 1 bài thuật toán Easy."
                },
                {
                  num: "Buổi 3",
                  title: "Vòng lặp & List Comprehension",
                  lesson: "Vòng lặp for, while, break, continue và viết code Python ngắn gọn bằng List Comprehension.",
                  homework: "Must do: Xây dựng menu dòng lệnh lặp cho đến khi người dùng thoát (Done when: không crash khi nhập sai). Should do: Giải 8 bài ngắn + trò chơi đoán số."
                }
              ]
            },
            {
              label: "Cấu trúc Dữ liệu Cốt lõi",
              detail: "(Lists & Tuples, Dictionaries, Sets & JSON)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Buổi 4",
                  title: "Lists & Tuples",
                  lesson: "Thao tác thêm, sửa, xóa, lọc, sắp xếp và cắt lát (slicing) danh sách dữ liệu trong dự án.",
                  homework: "Must do: Thêm tính năng lọc & sắp xếp danh sách thực thể trong dự án. Should do: Giải 1 bài thuật toán mảng (Array) & phân tích Big O cơ bản."
                },
                {
                  num: "Buổi 5",
                  title: "Dictionaries, Sets & JSON",
                  lesson: "Cấu trúc Key-Value lồng nhau (nền tảng JSON của Web và AI) và dùng Set để loại trùng lặp, tra cứu nhanh O(1).",
                  homework: "Must do: Thiết kế cấu trúc Dictionary lồng nhau cho dự án chính (Done when: lưu & tra cứu đủ trường). Should do: 1 bài thuật toán Hash Map / Dictionary."
                }
              ]
            },
            {
              label: "Hàm, Chuỗi & File",
              detail: "(Functions & Type Hints, Lambda/Strings, Files/Exceptions)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Buổi 6",
                  title: "Hàm (def) & Type Hints",
                  lesson: "Tách logic thành hàm sạch, phạm vi biến (Scope), return và viết Type Hints chuẩn (def get_item(id: int) -> dict).",
                  homework: "Must do: Tái cấu trúc toàn bộ code Buổi 2–5 thành các hàm có Type Hints rõ ràng. Should do: Viết tóm tắt nửa trang về Scope & Type Hints."
                },
                {
                  num: "Buổi 7",
                  title: "Hàm Nâng cao & Xử lý Chuỗi",
                  lesson: "*args, **kwargs, lambda, map/filter và xử lý, chuẩn hóa chuỗi văn bản chuyên sâu.",
                  homework: "Must do: Tạo bộ tìm kiếm & làm sạch văn bản linh hoạt cho dự án. Should do: Giải 1 bài thuật toán xử lý chuỗi (String)."
                },
                {
                  num: "Buổi 8",
                  title: "Files, Packages & Exceptions",
                  lesson: "Đọc/ghi file JSON/CSV bền vững, quản lý gói qua venv/pip (requirements.txt) và bắt lỗi try / except / finally.",
                  homework: "Must do: Lưu dữ liệu dự án ra JSON/CSV an toàn khi file thiếu/lỗi (Done when: chạy lại vẫn còn dữ liệu). Should do: Đẩy mốc CLI v0.1 lên GitHub."
                }
              ]
            },
            {
              label: "Debug, pytest & Nhập môn OOP",
              detail: "(Debugging & pytest tự động, Classes/Objects/Methods)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Buổi 9",
                  title: "Debugging & Kiểm thử Tự động (pytest)",
                  lesson: "Dùng Debugger đặt breakpoint dò lỗi bài bản và viết bộ unit test tự động bằng pytest.",
                  homework: "Must do: Viết tối thiểu 10 test pytest phủ các hàm chính & ca biên (Done when: pytest chạy xanh 100%). Bonus: Thêm test dữ liệu hỏng."
                },
                {
                  num: "Buổi 10",
                  title: "Classes, Objects, Attributes & Methods",
                  lesson: "Tư duy OOP: Class, Object, __init__, self, phân biệt biến Class vs Instance và Dunder methods (__str__, __repr__). Chốt mốc Quý 1!",
                  homework: "Must do: Chuyển thực thể chính sang Class kèm pytest xanh trên GitHub. Chuẩn bị Demo & Đánh giá Quý 1 (Build + Explain)."
                }
              ]
            }
          ]
        },
        {
          title: "Q2: OOP & PostgreSQL",
          span: "Buổi 11 – 20",
          items: [
            {
              label: "Trụ cột OOP & Tái cấu trúc",
              detail: "(Encapsulation/Inheritance, Polymorphism/ABC, Refactor)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Buổi 11",
                  title: "Tính Đóng gói & Kế thừa",
                  lesson: "Public/Private, @property (Getter/Setter) bảo vệ dữ liệu; kế thừa cha-con, ghi đè phương thức và super().",
                  homework: "Must do: Áp dụng @property + tạo 2 lớp con chuyên biệt kèm pytest. Should do: 1 bài thuật toán Two Pointers."
                },
                {
                  num: "Buổi 12",
                  title: "Đa hình & Trừu tượng (ABC)",
                  lesson: "Polymorphism và thiết kế giao diện chuẩn bằng Abstract Base Class (abc) để tách rời tầng lưu trữ.",
                  homework: "Must do: Tạo lớp trừu tượng Repository/Storage để chuẩn bị đổi sang PostgreSQL. Should do: 1 bài Stack/Queue."
                },
                {
                  num: "Buổi 13",
                  title: "Tái cấu trúc Dự án thành Hệ Class",
                  lesson: "Gom toàn bộ mã nguồn vào cấu trúc models/, services/, tests/ chuyên nghiệp, review code và push GitHub.",
                  homework: "Must do: Chạy xanh toàn bộ pytest sau refactor & vẽ sơ đồ Class vào README (Done when: không còn logic rời rạc ngoài Class)."
                }
              ]
            },
            {
              label: "Thiết kế DB & PostgreSQL",
              detail: "(Data Modeling ERD, SQL Basics, Updates/Aggregates)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Buổi 14",
                  title: "Thiết kế Database & Mô hình hóa (ERD)",
                  lesson: "RAM vs Disk, vì sao chọn PostgreSQL (SQL chuẩn + hỗ trợ pgvector sau này), xác định thực thể, Khóa chính/ngoại & quan hệ 1-1, 1-N, N-N.",
                  homework: "Must do: Vẽ sơ đồ ERD hoàn chỉnh (≥3 bảng liên kết) cho dự án. Should do: 1 bài Binary Search."
                },
                {
                  num: "Buổi 15",
                  title: "SQL Cốt lõi trên PostgreSQL",
                  lesson: "Cài PostgreSQL, viết lệnh CREATE TABLE, INSERT, SELECT, WHERE, ORDER BY cho lược đồ dự án.",
                  homework: "Must do: Nộp file schema.sql + 10 truy vấn lọc dữ liệu thực tế chạy đúng trên PostgreSQL."
                },
                {
                  num: "Buổi 16",
                  title: "UPDATE, DELETE, GROUP BY & Thống kê",
                  lesson: "Cập nhật/xóa an toàn có điều kiện, ràng buộc dữ liệu (NOT NULL, UNIQUE) và tổng hợp báo cáo với GROUP BY, COUNT, SUM, AVG.",
                  homework: "Must do: Viết 5 câu truy vấn thống kê cho dự án & kiểm tra ràng buộc lỗi. Should do: 1–2 bài thuật toán Q2."
                }
              ]
            },
            {
              label: "JOINs, Index & Python ORM",
              detail: "(INNER/LEFT JOIN, Indexes, SQLAlchemy / SQLModel ORM)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Buổi 17",
                  title: "Joins & Tối ưu Index",
                  lesson: "Liên kết đa bảng bằng INNER JOIN, LEFT JOIN; hiểu cơ chế Index và đọc EXPLAIN cơ bản.",
                  homework: "Must do: Viết 5 truy vấn JOIN nhiều bảng cho màn hình dự án và gắn Index cho cột hay tìm kiếm."
                },
                {
                  num: "Buổi 18",
                  title: "Kết nối Python & PostgreSQL bằng ORM",
                  lesson: "Ánh xạ Class OOP thành bảng PostgreSQL với SQLAlchemy / SQLModel, quản lý session và thao tác CRUD qua Python.",
                  homework: "Must do: Thay thế tầng JSON bằng PostgreSQL ORM (Done when: thêm/xem/sửa/xóa lưu thật xuống DB)."
                }
              ]
            },
            {
              label: "Mốc DB & Cầu nối Web",
              detail: "(S19: Milestone DB + Test | S20: Web & Tailwind CSS)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Buổi 19",
                  title: "Milestone Quý 2: Dự án chạy PostgreSQL & Kiểm thử",
                  lesson: "Hoàn thiện bộ integration test trên PostgreSQL, dọn dẹp kiến trúc và nghiệm thu Quý 2 (tự demo & giải thích thiết kế bảng/ORM).",
                  homework: "Must do: Toàn bộ test DB chạy xanh, gắn mốc v0.2 trên GitHub & viết tóm tắt nửa trang kiến trúc DB."
                },
                {
                  num: "Buổi 20",
                  title: "Cách Web vận hành & Tailwind CSS",
                  lesson: "Client-Server, HTTP/HTTPS, Status Codes, REST API và dùng Tailwind CSS dựng giao diện nhanh (bỏ qua HTML/CSS vỡ lòng).",
                  homework: "Must do: Nâng cấp trang dự án online bằng Tailwind CSS chuẩn responsive để mở đường sang Quý 3 (JS/Backend)."
                }
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Chốt Quý 1", detail: "(Python + pytest + GitHub)" },
        { label: "Chốt Quý 2", detail: "(PostgreSQL + ORM)" }
      ]
    },
    {
      id: "fullstack-web",
      theme: "crimson",
      icon: "globe",
      title: "Fullstack Web & AI Sớm",
      span: "Quý 3–4 • Buổi 21 – 42",
      subBranches: [
        {
          title: "Q3: JS, FastAPI & AI Sớm",
          span: "Buổi 21 – 31",
          items: [
            {
              label: "JavaScript Thực chiến (4 buổi)",
              detail: "(Modern JS, Arrays/DOM, Async/Fetch, Practice Pages)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Buổi 21",
                  title: "JavaScript Hiện đại (ES6+)",
                  lesson: "let/const, Arrow Functions, Template Literals, Destructuring, Spread/Rest đối chiếu trực tiếp từ Python.",
                  homework: "Must do: Hoàn thành 8 bài biến đổi dữ liệu ES6+ trên GitHub. Should do: 2 bài thuật toán Đệ quy (Recursion)."
                },
                {
                  num: "Buổi 22",
                  title: "Xử lý Mảng & Tương tác DOM",
                  lesson: "map, filter, find, reduce và thao tác DOM, lắng nghe sự kiện click/input/submit trên trình duyệt.",
                  homework: "Must do: Thêm tìm kiếm & lọc động cho trang web dự án (Done when: hoạt động mượt không cần tải lại trang)."
                },
                {
                  num: "Buổi 23",
                  title: "Async JavaScript & Fetch API",
                  lesson: "Promise, async/await, try/catch và gọi API thật bằng fetch kèm trạng thái Loading/Error.",
                  homework: "Must do: Kết nối trang dự án với 1 API thật, xử lý lỗi mạng sạch sẽ & cập nhật bản online."
                },
                {
                  num: "Buổi 24",
                  title: "Thực hành: Các trang Dự án Tương tác",
                  lesson: "Tổng hợp JS + DOM + Fetch + DevTools Debugging để xây hoàn chỉnh giao diện tương tác mẫu của dự án.",
                  homework: "Must do: Hoàn thiện mini-app JS tương tác sạch sẽ, kiểm tra tab Network & push mốc JS lên GitHub."
                }
              ]
            },
            {
              label: "TypeScript & FastAPI",
              detail: "(TS Basics/Interfaces, FastAPI Basics, Pydantic)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Buổi 25",
                  title: "TypeScript Cơ bản, Interface & Type Alias",
                  lesson: "Kiểm tra kiểu tĩnh tinh gọn, Interface & Type Alias khớp dữ liệu API (phần TS nâng cao để dành sang Buổi 39).",
                  homework: "Must do: Tạo file types/ cho toàn bộ thực thể dự án & chuyển 2 file tiện ích JS sang TS không lỗi."
                },
                {
                  num: "Buổi 26",
                  title: "FastAPI Cơ bản & Swagger UI",
                  lesson: "Khởi tạo Server FastAPI chuẩn cấu trúc, Routing, Path/Query Params, Swagger UI và API test với TestClient.",
                  homework: "Must do: Tạo 3 endpoint GET/POST kèm 5 test TestClient chạy xanh. Should do: 2 bài thuật toán Sorting."
                },
                {
                  num: "Buổi 27",
                  title: "Validate Dữ liệu với Pydantic",
                  lesson: "Kiểm soát chặt chẽ dữ liệu đầu vào/ra bằng Pydantic Schema (cũng là chuẩn ép kiểu JSON cho LLM sau này).",
                  homework: "Must do: Viết đủ Create/Update/Response Schema + test xác nhận lỗi 422 khi gửi dữ liệu sai."
                }
              ]
            },
            {
              label: "CRUD DB & Cloud API Sớm",
              detail: "(Full PostgreSQL CRUD API, First Cloud Deployment)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Buổi 28",
                  title: "Full CRUD API với PostgreSQL",
                  lesson: "Kết nối FastAPI vào tầng PostgreSQL ORM — hoàn thiện đầy đủ API thêm, xem, sửa, xóa kèm tìm kiếm/phân trang.",
                  homework: "Must do: Hoàn thiện đủ 4 API CRUD + bộ test tích hợp chạy xanh 100%."
                },
                {
                  num: "Buổi 29",
                  title: "Deploy Cloud Lần đầu cho Backend API",
                  lesson: "Đưa Backend FastAPI + PostgreSQL lên Cloud sớm để kiểm chứng chạy thực tế qua Internet.",
                  homework: "Must do: Kiểm tra Swagger UI trên link Cloud thật & test CRUD thành công (Done when: gửi được link API live)."
                }
              ]
            },
            {
              label: "Tính năng AI Sớm & Bảo mật 1",
              detail: "(S30: First AI + Key Safety/Limits | S31: Login/Hash/JWT)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Buổi 30",
                  title: "Tính năng AI Đầu tiên, Bảo mật Key & Giới hạn Chi phí",
                  lesson: "Gọi LLM API đầu tiên phía Backend FastAPI; dạy bảo mật API Key (.env, không commit), thiết lập Spending Limits & Rate Limiting ngay từ đầu.",
                  homework: "Must do: Hoàn thiện 1 endpoint AI hữu ích trên Cloud có giới hạn tốc độ & không lộ key trên GitHub."
                },
                {
                  num: "Buổi 31",
                  title: "Bảo mật Đăng nhập 1: Đăng ký, Hash & JWT Token",
                  lesson: "Mã hóa mật khẩu an toàn, luồng Đăng ký/Đăng nhập với JWT Token. Chốt mốc Quý 3!",
                  homework: "Must do: Bảo vệ API ghi & API AI bằng JWT (trả về 401 khi thiếu token) + Chuẩn bị Đánh giá Quý 3."
                }
              ]
            }
          ]
        },
        {
          title: "Q4: Frontend & Launch",
          span: "Buổi 32 – 42",
          items: [
            {
              label: "Bảo mật 2 & React (2 buổi)",
              detail: "(Roles/CORS/Uploads, React 1 Props, React 2 State/Effects)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Buổi 32",
                  title: "Bảo mật Đăng nhập 2: Roles, CORS & Upload File",
                  lesson: "Phân quyền người dùng (RBAC), cấu hình CORS chặt chẽ cho Frontend và xử lý Upload ảnh/tài liệu.",
                  homework: "Must do: Thêm phân quyền Admin/User & endpoint upload ảnh có test. Should do: 2 bài thuật toán Trees."
                },
                {
                  num: "Buổi 33",
                  title: "React 1: Components & Props",
                  lesson: "Tư duy chia nhỏ giao diện thành Component tái sử dụng, JSX và truyền dữ liệu an toàn qua Props.",
                  homework: "Must do: Dựng 4 Component giao diện cốt lõi của dự án với Props chuẩn TypeScript."
                },
                {
                  num: "Buổi 34",
                  title: "React 2: State & Effects",
                  lesson: "Quản lý trạng thái tương tác bằng useState và đồng bộ vòng đời dữ liệu với useEffect.",
                  homework: "Must do: Xây bộ lọc tương tác, modal chi tiết và kiểm tra luồng re-render sạch sẽ."
                }
              ]
            },
            {
              label: "Next.js, Kết nối API & Forms",
              detail: "(App Router, Backend Sync, Forms & Data Changes)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Buổi 35",
                  title: "Next.js, Routing & Server/Client Components",
                  lesson: "Tổ chức App Router, điều hướng đa trang, Dynamic Routes (/items/[id]) và phân biệt Server vs Client Components.",
                  homework: "Must do: Hoàn thiện cấu trúc đa trang + trang chi tiết động /items/[id]. Should do: 2 bài BFS/DFS."
                },
                {
                  num: "Buổi 36",
                  title: "Kết nối Frontend – Backend Thực tế",
                  lesson: "Fetch dữ liệu thật từ FastAPI Cloud đổ lên Next.js, xử lý đầy đủ trạng thái Loading, Empty và Error.",
                  homework: "Must do: Hiển thị danh sách thật từ PostgreSQL + gắn widget gọi tính năng AI từ Buổi 30."
                },
                {
                  num: "Buổi 37",
                  title: "Forms & Cập nhật Dữ liệu Thời gian thực",
                  lesson: "Controlled Forms, Validation đầu vào và cập nhật giao diện ngay khi thêm/sửa/xóa thành công.",
                  homework: "Must do: Hoàn thiện Form Thêm/Sửa/Xóa đồng bộ 100% với FastAPI & PostgreSQL."
                }
              ]
            },
            {
              label: "Trang Đăng nhập & TS Nâng cao",
              detail: "(Login/Protected Routes, Advanced TS Applied)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Buổi 38",
                  title: "Trang Đăng nhập & Bảo vệ Route Nội bộ",
                  lesson: "Tích hợp giao diện Đăng ký/Đăng nhập, quản lý phiên đăng nhập an toàn và chặn truy cập trang riêng tư.",
                  homework: "Must do: Kiểm chứng đủ luồng đăng nhập/đăng xuất/hết hạn token trên bản preview Vercel."
                },
                {
                  num: "Buổi 39",
                  title: "TypeScript Nâng cao Áp dụng vào Dự án",
                  lesson: "Áp dụng Generics (<T>), Union/Intersection, Type Narrowing và Utility Types (Partial, Pick, Omit) vào đúng code dự án.",
                  homework: "Must do: Viết lớp apiClient<T> tái sử dụng & dọn sạch toàn bộ kiểu any trong dự án."
                }
              ]
            },
            {
              label: "UI, Kiểm thử & Ra mắt Công khai",
              detail: "(Responsive/UI Kit, E2E Security, S42: Public Launch)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Buổi 40",
                  title: "Thiết kế Responsive & Thư viện UI (Shadcn/UI)",
                  lesson: "Tích hợp Shadcn/UI chuẩn sản phẩm thương mại và tối ưu hiển thị mượt trên cả điện thoại lẫn máy tính.",
                  homework: "Must do: Nâng cấp toàn bộ nút, form, bảng và kiểm tra giao diện trên màn hình điện thoại."
                },
                {
                  num: "Buổi 41",
                  title: "Kiểm thử Toàn luồng & Rà soát Bảo mật",
                  lesson: "Test trọn luồng Next.js ↔ FastAPI ↔ PostgreSQL ↔ AI, rà soát bảo mật phân quyền, CORS và biến môi trường.",
                  homework: "Must do: Hoàn thành checklist QA, sửa sạch lỗi biên và chuẩn bị kịch bản demo + giải thích sâu."
                },
                {
                  num: "Buổi 42",
                  title: "Milestone Năm 1: Ra mắt Công khai với Người dùng thật",
                  lesson: "Deploy chính thức lên Vercel + Cloud, mời người dùng thật trải nghiệm; học viên bảo vệ & giải thích sâu toàn bộ kiến trúc Năm 1.",
                  homework: "Must do: Hoàn thiện tài liệu tổng kết Năm 1 trên GitHub & tham gia Đánh giá Quý 4 (chốt lộ trình Năm 2)."
                }
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Chốt Quý 3", detail: "(Cloud API + Auth + AI sớm)" },
        { label: "Chốt Năm 1 (Q4)", detail: "(Web công khai + Giải thích sâu)" }
      ]
    },
    {
      id: "ai-engineer",
      theme: "green",
      icon: "ai-chip",
      title: "AI Engineer, RAG & Agents",
      span: "Quý 5–8 • Buổi 43 – 84",
      subBranches: [
        {
          title: "Q5–Q6: ML & Deep Learning",
          span: "Buổi 43 – 64",
          items: [
            {
              label: "Dữ liệu & Toán cho AI (2 buổi)",
              detail: "(NumPy, Pandas, EDA, Math 1 Vectors, Math 2 Stats/Grad)",
              quarterIdx: 4,
              sessions: [
                {
                  num: "Buổi 43",
                  title: "Tính toán Ma trận với NumPy",
                  lesson: "ndarray, Broadcasting, Vectorization và các phép toán ma trận/vector (nền tảng Embeddings).",
                  homework: "Must do: Cài đặt phép đo tương đồng vector bằng NumPy thuần & so tốc độ với vòng lặp. Should do: 2 bài Heap/Graph."
                },
                {
                  num: "Buổi 44",
                  title: "Xử lý Dữ liệu với Pandas",
                  lesson: "DataFrame, làm sạch dữ liệu thiếu (Missing Values), lọc, GroupBy và gộp bảng dữ liệu thực tế.",
                  homework: "Must do: Làm sạch bộ dữ liệu cho bài toán dự đoán của dự án và xuất file sạch."
                },
                {
                  num: "Buổi 45",
                  title: "Khám phá & Trực quan hóa (EDA)",
                  lesson: "Phân tích dữ liệu khám phá (EDA) và vẽ biểu đồ xu hướng bằng Matplotlib & Seaborn.",
                  homework: "Must do: Tạo notebook EDA với 4 biểu đồ trọng tâm kèm nhận xét rút ra."
                },
                {
                  num: "Buổi 46",
                  title: "Toán 1: Vector & Ma trận",
                  lesson: "Trực giác Đại số tuyến tính qua code: Dot Product, Cosine Similarity, phép nhân ma trận và ứng dụng trong AI.",
                  homework: "Must do: Viết hàm tìm kiếm tài liệu tương đồng đơn giản bằng Cosine Similarity trên NumPy."
                },
                {
                  num: "Buổi 47",
                  title: "Toán 2: Xác suất, Đạo hàm & Gradient Descent",
                  lesson: "Trực giác thống kê, đạo hàm và lập trình vòng lặp tối ưu Gradient Descent từ con số 0.",
                  homework: "Must do: Tự code Gradient Descent trên hàm mất mát đơn giản và vẽ biểu đồ hội tụ."
                }
              ]
            },
            {
              label: "Machine Learning → Web App",
              detail: "(ML Core, Linear/Logistic, RF, Eval/Pipelines, Boosting/PCA, Web)",
              quarterIdx: 4,
              sessions: [
                {
                  num: "Buổi 48",
                  title: "Nền tảng Machine Learning",
                  lesson: "Supervised vs Unsupervised, chia tập Train/Val/Test chuẩn và phòng chống Overfitting / Underfitting.",
                  homework: "Must do: Thiết lập quy trình chia tập dữ liệu không rò rỉ (Data Leakage) cho dự án."
                },
                {
                  num: "Buổi 49",
                  title: "Hồi quy Tuyến tính (Linear Regression)",
                  lesson: "Dự đoán giá trị liên tục (giá/doanh thu), hàm mất mát MSE và đánh giá sai số RMSE/R².",
                  homework: "Must do: Huấn luyện mô hình hồi quy cơ sở (baseline) và ghi nhận chỉ số đánh giá."
                },
                {
                  num: "Buổi 50",
                  title: "Hồi quy Logistic & Phân loại",
                  lesson: "Phân loại nhị phân, hàm Sigmoid và tiền xử lý đặc trưng (Feature Scaling & Encoding).",
                  homework: "Must do: Xây mô hình phân loại nhị phân và so kết quả trước/sau khi chuẩn hóa đặc trưng."
                },
                {
                  num: "Buổi 51",
                  title: "Cây Quyết định & Random Forest",
                  lesson: "Decision Tree, Bagging Ensemble (Random Forest) với Scikit-learn và phân tích Feature Importance.",
                  homework: "Must do: Huấn luyện Random Forest và vẽ biểu đồ top đặc trưng ảnh hưởng mạnh nhất."
                },
                {
                  num: "Buổi 52",
                  title: "Đánh giá Mô hình & Pipelines",
                  lesson: "Confusion Matrix, Precision/Recall/F1-Score, Cross-Validation và đóng gói Scikit-learn Pipeline.",
                  homework: "Must do: Đóng gói tiền xử lý + mô hình tốt nhất vào 1 Pipeline hoàn chỉnh."
                },
                {
                  num: "Buổi 53",
                  title: "Tổng quan: Gradient Boosting, Clustering & PCA",
                  lesson: "Thuật toán XGBoost/LightGBM cho dữ liệu bảng, phân cụm K-Means và giảm chiều PCA. Chốt mốc Quý 5!",
                  homework: "Must do: So sánh XGBoost với Random Forest + chuẩn bị Đánh giá Quý 5 (mô hình dự đoán hoàn chỉnh)."
                },
                {
                  num: "Buổi 54",
                  title: "Đưa Mô hình ML lên Web App",
                  lesson: "Xuất mô hình (.joblib), tạo API dự đoán có kiểm thử trên FastAPI và hiển thị trên giao diện Next.js.",
                  homework: "Must do: Deploy tính năng dự đoán ML lên Web chạy thật (Done when: nhập form trên Web trả dự đoán)."
                }
              ]
            },
            {
              label: "PyTorch & Thị giác Máy tính",
              detail: "(Neural Nets, PyTorch, Training Loop, CNNs, Transfer/YOLO)",
              quarterIdx: 5,
              sessions: [
                {
                  num: "Buổi 55",
                  title: "Mạng Nơ-ron Nhân tạo (MLP)",
                  lesson: "Perceptron, mạng đa tầng, hàm kích hoạt (ReLU, Softmax) và lan truyền ngược (Backpropagation).",
                  homework: "Must do: Minh họa tính toán xuôi/ngược qua mạng nhỏ. Should do: 2 bài Backtracking/DP."
                },
                {
                  num: "Buổi 56",
                  title: "Nền tảng PyTorch",
                  lesson: "PyTorch Tensor, CPU/GPU, đạo hàm tự động Autograd và Dataset/DataLoader.",
                  homework: "Must do: Viết Custom Dataset + DataLoader chuẩn bị dữ liệu theo batch."
                },
                {
                  num: "Buổi 57",
                  title: "Huấn luyện Mạng Nơ-ron PyTorch",
                  lesson: "Viết Training Loop chuẩn với nn.Module, Cross-Entropy, bộ tối ưu Adam và lưu checkpoint.",
                  homework: "Must do: Huấn luyện mô hình PyTorch hoàn chỉnh, vẽ đường cong Train/Val Loss."
                },
                {
                  num: "Buổi 58",
                  title: "Thị giác Máy tính với CNN",
                  lesson: "Mạng nơ-ron tích chập (Conv2d, Pooling) và bài toán phân loại hình ảnh thực tế.",
                  homework: "Must do: Huấn luyện CNN phân loại ảnh có Data Augmentation và báo cáo độ chính xác."
                },
                {
                  num: "Buổi 59",
                  title: "Học Chuyển giao & Nhận diện Vật thể (YOLO)",
                  lesson: "Tận dụng Pre-trained ResNet/EfficientNet và nhận diện vật thể thời gian thực với YOLOv8/v11.",
                  homework: "Must do: Chạy nhận diện YOLO trên bộ ảnh mẫu và xuất tọa độ vật thể ra JSON."
                }
              ]
            },
            {
              label: "NLP & Transformers (2 buổi)",
              detail: "(Embeddings, Self-Attention, Mini-Model, HF Fine-tune, Web)",
              quarterIdx: 5,
              sessions: [
                {
                  num: "Buổi 60",
                  title: "Xử lý Văn bản & Word Embeddings",
                  lesson: "Tiền xử lý văn bản, tách từ (Tokenization) và biểu diễn vector ngữ nghĩa.",
                  homework: "Must do: Phân tích đầu ra Tokenizer và trực quan hóa độ tương đồng các cặp từ."
                },
                {
                  num: "Buổi 61",
                  title: "Transformers 1: Cơ chế Self-Attention",
                  lesson: "Hiểu sâu cơ chế Self-Attention (Q, K, V) — trái tim của GPT, Gemini và BERT.",
                  homework: "Must do: Tự cài đặt lớp Self-Attention bằng PyTorch và giải thích trực quan bằng ví dụ."
                },
                {
                  num: "Buổi 62",
                  title: "Transformers 2: Tự xây & Test Mô hình Nhỏ",
                  lesson: "Ghép khối Transformer nhỏ bằng PyTorch, chạy thử huấn luyện & kiểm thử hành vi mô hình.",
                  homework: "Must do: Chạy huấn luyện thành công mini-Transformer và viết tóm tắt cơ chế hoạt động."
                },
                {
                  num: "Buổi 63",
                  title: "Hugging Face & Tinh chỉnh (Fine-tuning)",
                  lesson: "Dùng thư viện transformers tải mô hình mã nguồn mở và fine-tune (PhoBERT / RoBERTa) cho bài toán văn bản.",
                  homework: "Must do: So sánh độ chính xác mô hình trước và sau fine-tune trên tập test."
                },
                {
                  num: "Buổi 64",
                  title: "Milestone Quý 6: Mô hình Ảnh/Văn bản chạy trên Web",
                  lesson: "Tích hợp Upload ảnh YOLO hoặc phân tích bình luận lên trang Web hiện tại kèm test. Chốt mốc Quý 6!",
                  homework: "Must do: Deploy bản cập nhật CV/NLP lên Cloud & tham gia Đánh giá Quý 6."
                }
              ]
            }
          ]
        },
        {
          title: "Q7–Q8: GenAI, Agents & Finale",
          span: "Buổi 65 – 84",
          items: [
            {
              label: "LLM, pgvector RAG & Eval",
              detail: "(Deep LLMs, Prompting, pgvector, RAG 1–2, Eval & Guardrails)",
              quarterIdx: 6,
              sessions: [
                {
                  num: "Buổi 65",
                  title: "LLM & API Chuyên sâu",
                  lesson: "Tokens, Context Window, Temperature, Top-p và trừu tượng hóa gọi API OpenAI / Gemini / Claude.",
                  homework: "Must do: So sánh độ trễ, chất lượng & chi phí token giữa 2 LLM. Should do: 1 Mock Interview/tháng."
                },
                {
                  num: "Buổi 66",
                  title: "Prompting & Structured Outputs",
                  lesson: "Few-shot, Chain-of-Thought (CoT) và ép LLM trả về JSON đúng 100% theo Pydantic Schema.",
                  homework: "Must do: Xây 3 mẫu prompt Structured Output kèm bộ pytest kiểm tra schema."
                },
                {
                  num: "Buổi 67",
                  title: "Embeddings & Vector Search với pgvector",
                  lesson: "Tạo Embedding và bật mở rộng pgvector ngay trên chính PostgreSQL của dự án.",
                  homework: "Must do: Tạo cột vector trong PostgreSQL, nạp 20 đoạn văn và chạy tìm kiếm ngữ nghĩa."
                },
                {
                  num: "Buổi 68",
                  title: "RAG 1: Nạp Tài liệu & Chunking",
                  lesson: "Đọc PDF, Word, Web và áp dụng các chiến lược cắt đoạn (Chunking) giữ trọn ngữ cảnh.",
                  homework: "Must do: Xây pipeline nạp tài liệu PDF thật vào PostgreSQL pgvector kèm metadata số trang."
                },
                {
                  num: "Buổi 69",
                  title: "RAG 2: Hybrid Search, Re-ranking & Trích dẫn",
                  lesson: "Tìm kiếm kết hợp (SQL từ khóa + pgvector ngữ nghĩa), sắp xếp lại (Re-ranking) và trả lời kèm nguồn trích dẫn.",
                  homework: "Must do: Nâng cấp API hỏi đáp trả về rõ tên tài liệu & số trang nguồn."
                },
                {
                  num: "Buổi 70",
                  title: "Đánh giá (RAGAS) & Chống Ảo giác (Guardrails)",
                  lesson: "Đo lường độ trung thực & liên quan bằng RAGAS ngay sau RAG; đặt luật từ chối khi thiếu dữ liệu.",
                  homework: "Must do: Tạo bộ 15 câu kiểm chuẩn (golden set) và chấm điểm hệ thống RAG trước khi thêm Agent."
                }
              ]
            },
            {
              label: "Workflows, Memory & Streaming",
              detail: "(LangChain, Chat Memory, Function Calling, S74: Live Stream)",
              quarterIdx: 6,
              sessions: [
                {
                  num: "Buổi 71",
                  title: "Điều phối Luồng AI với LangChain",
                  lesson: "Xây chuỗi xử lý LCEL gọn gàng, quản lý Prompt Template và tái cấu trúc pipeline AI.",
                  homework: "Must do: Chuyển pipeline RAG hiện tại sang cấu trúc LCEL sạch sẽ, dễ mở rộng."
                },
                {
                  num: "Buổi 72",
                  title: "Bộ nhớ Hội thoại (Conversation Memory)",
                  lesson: "Lưu lịch sử chat ngắn hạn & tóm tắt dài hạn xuống bảng PostgreSQL để nhớ ngữ cảnh qua nhiều phiên.",
                  homework: "Must do: Hỗ trợ nhiều cuộc trò chuyện độc lập, F5 vẫn giữ nguyên lịch sử từ PostgreSQL."
                },
                {
                  num: "Buổi 73",
                  title: "Function Calling & Tool Use",
                  lesson: "Cho phép LLM tự động gọi hàm Python, truy vấn PostgreSQL an toàn hoặc gọi API bên ngoài.",
                  homework: "Must do: Viết 2 công cụ (Tools) thực tế cho trợ lý (VD: tra cứu dữ liệu dự án + tính toán)."
                },
                {
                  num: "Buổi 74",
                  title: "Milestone Quý 7: Trợ lý Streaming Thời gian thực",
                  lesson: "Kỹ thuật Server-Sent Events (SSE) đẩy câu trả lời AI từng chữ kèm nguồn trích dẫn lên Next.js. Chốt mốc Quý 7!",
                  homework: "Must do: Deploy trợ lý RAG streaming lên Cloud & tham gia Đánh giá Quý 7."
                }
              ]
            },
            {
              label: "AI Agents, Local LLM & Multimodal",
              detail: "(ReAct Agents, LangGraph Multi-Agent, Ollama/LoRA, Multimodal)",
              quarterIdx: 7,
              sessions: [
                {
                  num: "Buổi 75",
                  title: "AI Agents (Tư duy ReAct)",
                  lesson: "Thiết kế Agent tự lập kế hoạch nhiều bước, dùng công cụ và tự sửa lỗi theo vòng lặp ReAct.",
                  homework: "Must do: Xây ReAct Agent giải câu hỏi kết hợp tài liệu RAG + dữ liệu DB. Should do: 1 Mock Interview."
                },
                {
                  num: "Buổi 76",
                  title: "Hệ thống Đa tác tử (LangGraph Multi-Agent)",
                  lesson: "Điều phối nhiều Agent chuyên biệt (nghiên cứu, kiểm chứng, tổng hợp) bằng đồ thị trạng thái LangGraph.",
                  homework: "Must do: Cài đặt quy trình 2–3 Agent phối hợp và vẽ sơ đồ trạng thái LangGraph."
                },
                {
                  num: "Buổi 77",
                  title: "Local LLM (Ollama) & Fine-tuning LoRA",
                  lesson: "Chạy mô hình mã nguồn mở bảo mật nội bộ với Ollama (Llama/Qwen) và khái niệm tinh chỉnh LoRA/QLoRA.",
                  homework: "Must do: Thêm biến cấu hình chuyển đổi linh hoạt giữa Cloud LLM và Local Ollama."
                },
                {
                  num: "Buổi 78",
                  title: "AI Đa phương thức (Hình ảnh & Giọng nói)",
                  lesson: "Kết hợp Văn bản, Vision-Language Models (hỏi đáp qua ảnh) và Giọng nói (STT/TTS).",
                  homework: "Must do: Tích hợp gửi ảnh hỏi đáp hoặc nhập liệu giọng nói vào giao diện trợ lý."
                }
              ]
            },
            {
              label: "Docker, Tối ưu & Tốt nghiệp",
              detail: "(Docker, Cost Tuning, Final Backend/UI, Security, Portfolio)",
              quarterIdx: 7,
              sessions: [
                {
                  num: "Buổi 79",
                  title: "Đóng gói Hệ thống với Docker",
                  lesson: "Viết Dockerfile & docker-compose (FastAPI + PostgreSQL/pgvector) đảm bảo chạy đồng nhất mọi máy.",
                  homework: "Must do: Khởi chạy toàn bộ hệ thống bằng 1 lệnh docker compose up."
                },
                {
                  num: "Buổi 80",
                  title: "Tối ưu Hiệu năng & Chi phí AI",
                  lesson: "Semantic Caching, hàng đợi xử lý nền (Background Tasks) và theo dõi chi phí Token.",
                  homework: "Must do: Đo độ trễ và lượng token tiết kiệm trước/sau khi bật Semantic Caching."
                },
                {
                  num: "Buổi 81",
                  title: "Dự án Cuối khóa 1: Hoàn thiện AI Backend",
                  lesson: "Tổng hợp hoàn chỉnh lõi Backend (ML + CV/NLP + pgvector RAG + Multi-Agent) trên FastAPI.",
                  homework: "Must do: Rà soát log, xử lý lỗi và chạy xanh toàn bộ test backend."
                },
                {
                  num: "Buổi 82",
                  title: "Dự án Cuối khóa 2: Hoàn thiện Giao diện AI",
                  lesson: "Hoàn thiện toàn bộ trải nghiệm Next.js + TS (Upload tài liệu, Chat Streaming, Nguồn trích dẫn, Dashboard).",
                  homework: "Must do: Rà soát responsive trên điện thoại/máy tính và tinh chỉnh UX."
                },
                {
                  num: "Buổi 83",
                  title: "Kiểm thử Hệ thống & Bảo mật AI",
                  lesson: "Kiểm thử toàn diện, chống Prompt Injection, bảo mật API Keys và thiết lập CI tự động trên GitHub.",
                  homework: "Must do: Vượt qua bộ test Prompt Injection & bật GitHub Actions chạy test tự động."
                },
                {
                  num: "Buổi 84",
                  title: "Deploy Cuối khóa, Portfolio & Thuyết trình",
                  lesson: "Deploy trọn bộ sản phẩm Fullstack AI lên Cloud, hoàn thiện Portfolio, CV và thuyết trình bảo vệ toàn bộ dự án.",
                  homework: "Must do: Xuất bản trang Portfolio + video demo và hoàn thiện hồ sơ ứng tuyển thực tập."
                }
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Chốt Q5–Q6", detail: "(ML & CV/NLP trên Web)" },
        { label: "Chốt Năm 2 (Q7–Q8)", detail: "(RAG/Agents + Portfolio)" }
      ]
    }
  ],
  en: [
    {
      id: "python-sql",
      theme: "blue",
      icon: "database-code",
      title: "Python, OOP & PostgreSQL",
      span: "Q1–Q2 • Sessions 1 – 20",
      subBranches: [
        {
          title: "Q1: Python Foundations",
          span: "Sessions 1 – 10",
          items: [
            {
              label: "Setup, Git/GitHub & Basics",
              detail: "(Git/GitHub + 1st Page Online, Variables/If, Loops)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Session 1",
                  title: "Setup, Git & GitHub, First Project Page Online",
                  lesson: "Configure VS Code, Python, Git & GitHub. Leverage existing HTML/CSS basics to publish the very first project page online (GitHub Pages / Vercel).",
                  homework: "Must do: Publish the live project starter page with a clean README (Done when: live link loads & ≥2 clean commits). Should do: Run a Python intro script."
                },
                {
                  num: "Session 2",
                  title: "Variables, Conditions & Input Validation",
                  lesson: "Primitive types (int, float, str, bool), logical operators, if / elif / else, and core input validation rules for the project.",
                  homework: "Must do: Add 5 edge-case validation rules & push to GitHub. Should do: Redo class examples from memory + 1 easy algorithm problem."
                },
                {
                  num: "Session 3",
                  title: "Loops & List Comprehensions",
                  lesson: "for/while loops, break, continue, and concise Pythonic List Comprehensions.",
                  homework: "Must do: Build a project CLI menu that repeats until the user quits (Done when: invalid input never crashes it). Should do: 8 short exercises + number guessing game."
                }
              ]
            },
            {
              label: "Core Data Structures",
              detail: "(Lists & Tuples, Dictionaries, Sets & JSON)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Session 4",
                  title: "Lists & Tuples",
                  lesson: "Adding, editing, deleting, filtering, sorting, and slicing Lists & Tuples in the project.",
                  homework: "Must do: Add list filtering & sorting for project items. Should do: 1 easy Array problem & state its Big O cost."
                },
                {
                  num: "Session 5",
                  title: "Dictionaries, Sets & JSON",
                  lesson: "Nested Key-Value structures (the foundation for Web & AI JSON) and Sets for deduplication & O(1) lookups.",
                  homework: "Must do: Model the main project entity as nested Dictionaries (Done when: all fields store & query cleanly). Should do: 1 easy Dictionary problem."
                }
              ]
            },
            {
              label: "Functions, Strings & Files",
              detail: "(Functions & Type Hints, Lambda/Strings, Files/Exceptions)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Session 6",
                  title: "Functions & Type Hints",
                  lesson: "Clean modular functions, Scope, return values, and Python Type Hints (def get_item(id: int) -> dict).",
                  homework: "Must do: Refactor Sessions 2–5 into typed functions. Should do: Write a half-page summary of Scope & Type Hints."
                },
                {
                  num: "Session 7",
                  title: "Advanced Functions & Strings",
                  lesson: "*args, **kwargs, lambda, map/filter, and deep string normalization/processing.",
                  homework: "Must do: Build a flexible text search & cleaning helper for the project. Should do: 1 easy String algorithm problem."
                },
                {
                  num: "Session 8",
                  title: "Files, Packages & Exceptions",
                  lesson: "Read/write JSON & CSV files persistently, manage packages with venv/pip (requirements.txt), and handle exceptions (try / except / finally).",
                  homework: "Must do: Persist project data safely to JSON/CSV (Done when: data survives restart & missing files don't crash). Should do: Tag CLI v0.1 on GitHub."
                }
              ]
            },
            {
              label: "Debugging, pytest & OOP Intro",
              detail: "(Debugger + pytest Suite, Classes/Objects/Methods)",
              quarterIdx: 0,
              sessions: [
                {
                  num: "Session 9",
                  title: "Debugging & Automated Tests with pytest",
                  lesson: "Use the VS Code Debugger (breakpoints, call stack) systematically and build an automated pytest test suite.",
                  homework: "Must do: Write ≥10 pytest tests covering core logic & edge cases (Done when: pytest passes 100%). Bonus: Add malformed-input tests."
                },
                {
                  num: "Session 10",
                  title: "Classes, Objects, Attributes & Methods",
                  lesson: "OOP mindset: Class, Object, __init__, self, Class vs Instance variables, and Dunder methods (__str__, __repr__). Quarter 1 milestone!",
                  homework: "Must do: Convert the core entity to a Class with passing pytest tests on GitHub. Prepare for Quarter 1 Review (Build + Explain)."
                }
              ]
            }
          ]
        },
        {
          title: "Q2: OOP & PostgreSQL",
          span: "Sessions 11 – 20",
          items: [
            {
              label: "OOP Pillars & Refactoring",
              detail: "(Encapsulation/Inheritance, Polymorphism/ABC, Refactor)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Session 11",
                  title: "Encapsulation & Inheritance",
                  lesson: "Public/Private access, @property getters/setters for data validation, parent-child inheritance, overriding, and super().",
                  homework: "Must do: Add @property validation + 2 subclasses with pytest tests. Should do: 1–2 easy Two Pointers problems."
                },
                {
                  num: "Session 12",
                  title: "Polymorphism & Abstraction (ABC)",
                  lesson: "Polymorphism and clean contracts with Abstract Base Classes (abc) to decouple storage from business logic.",
                  homework: "Must do: Define an abstract Repository interface ready for PostgreSQL. Should do: 1 Stack/Queue problem."
                },
                {
                  num: "Session 13",
                  title: "Refactoring the Project into Classes",
                  lesson: "Organize the codebase cleanly into models/, services/, and tests/, perform code review, and push to GitHub.",
                  homework: "Must do: All pytest suites pass after refactor & document class layout in README (Done when: zero loose procedural logic remains)."
                }
              ]
            },
            {
              label: "DB Modeling & PostgreSQL",
              detail: "(Data Modeling ERD, SQL Basics, Updates/Aggregates)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Session 14",
                  title: "Database Design & Data Modeling",
                  lesson: "RAM vs Disk, why PostgreSQL (transferable SQL + future pgvector), entities, Primary/Foreign Keys, and 1-1 / 1-N / N-N relations.",
                  homework: "Must do: Draw the complete ERD (≥3 linked tables) for the project. Should do: 1 Binary Search problem."
                },
                {
                  num: "Session 15",
                  title: "SQL Basics in PostgreSQL",
                  lesson: "Set up PostgreSQL, write CREATE TABLE, INSERT, SELECT, WHERE, and ORDER BY for the project schema.",
                  homework: "Must do: Commit schema.sql + 10 real SELECT/WHERE queries running cleanly on PostgreSQL."
                },
                {
                  num: "Session 16",
                  title: "SQL Updates, Grouping & Aggregates",
                  lesson: "Safe UPDATE/DELETE, table constraints (NOT NULL, UNIQUE), and analytics queries with GROUP BY, COUNT, SUM, AVG.",
                  homework: "Must do: Write 5 analytics queries for the project & verify constraint violations. Should do: 1–2 Q2 algorithm problems."
                }
              ]
            },
            {
              label: "JOINs, Indexes & Python ORM",
              detail: "(INNER/LEFT JOIN, Indexes, SQLAlchemy / SQLModel ORM)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Session 17",
                  title: "Joins & Indexes",
                  lesson: "Combine tables with INNER JOIN and LEFT JOIN; understand how Indexes speed up queries and inspect EXPLAIN.",
                  homework: "Must do: Write 5 multi-table JOIN queries for project views and add indexes to key search columns."
                },
                {
                  num: "Session 18",
                  title: "Python & SQL with an ORM",
                  lesson: "Map OOP Classes to PostgreSQL tables using SQLAlchemy / SQLModel, manage sessions, and run CRUD from Python.",
                  homework: "Must do: Replace JSON storage with PostgreSQL ORM (Done when: all CRUD changes persist in PostgreSQL)."
                }
              ]
            },
            {
              label: "DB Milestone & Web Bridge",
              detail: "(S19: Milestone DB + Tests | S20: Web & Tailwind CSS)",
              quarterIdx: 1,
              sessions: [
                {
                  num: "Session 19",
                  title: "Quarter 2 Milestone: Project Connected to DB & Tested",
                  lesson: "Complete PostgreSQL integration tests, clean up architecture, and hold Quarter 2 Review (demo & explain DB schema/ORM).",
                  homework: "Must do: All DB tests green, tag v0.2 on GitHub & write a half-page summary of the database design."
                },
                {
                  num: "Session 20",
                  title: "How the Web Works & Tailwind CSS",
                  lesson: "Client-Server, HTTP/HTTPS, Status Codes, REST APIs, and rapid styling with Tailwind CSS (skipping basic HTML/CSS).",
                  homework: "Must do: Upgrade the live starter page with responsive Tailwind CSS to bridge cleanly into Q3 (JS & Backend)."
                }
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Q1 Goal", detail: "(Tested Python on GitHub)" },
        { label: "Q2 Goal", detail: "(PostgreSQL + ORM)" }
      ]
    },
    {
      id: "fullstack-web",
      theme: "crimson",
      icon: "globe",
      title: "Fullstack Web & Early AI",
      span: "Q3–Q4 • Sessions 21 – 42",
      subBranches: [
        {
          title: "Q3: JS, FastAPI & First AI",
          span: "Sessions 21 – 31",
          items: [
            {
              label: "Practical JavaScript (4 S.)",
              detail: "(Modern JS, Arrays/DOM, Async/Fetch, Practice Pages)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Session 21",
                  title: "Modern JavaScript (ES6+)",
                  lesson: "let/const, Arrow Functions, Template Literals, Destructuring, and Spread/Rest mapped directly from Python.",
                  homework: "Must do: Complete 8 ES6+ transformation exercises on GitHub. Should do: 2 easy Recursion problems."
                },
                {
                  num: "Session 22",
                  title: "Array Methods & the DOM",
                  lesson: "map, filter, find, reduce, plus DOM manipulation and browser events (click, input, submit).",
                  homework: "Must do: Add live search & dynamic filtering to the project webpage (Done when: updates instantly without reload)."
                },
                {
                  num: "Session 23",
                  title: "Async JavaScript & Fetch",
                  lesson: "Promises, async/await, try/catch, and calling real APIs with fetch including Loading/Error states.",
                  homework: "Must do: Connect the project page to a real API with clean error recovery and update the live deploy."
                },
                {
                  num: "Session 24",
                  title: "Practice: Interactive Project Pages",
                  lesson: "Combine JS, DOM, Fetch, and DevTools Debugging to build clean interactive prototype pages for the project.",
                  homework: "Must do: Polish interactive JS mini-app, verify calls in Network tab, and push JS milestone to GitHub."
                }
              ]
            },
            {
              label: "TypeScript & FastAPI",
              detail: "(TS Basics/Interfaces, FastAPI Basics, Pydantic)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Session 25",
                  title: "TypeScript Basics, Interfaces & Type Aliases",
                  lesson: "Lean static typing, Interfaces, and Type Aliases matching API payloads (advanced TS deferred to Session 39).",
                  homework: "Must do: Author types/ for all project entities & convert 2 JS helpers to TypeScript with zero errors."
                },
                {
                  num: "Session 26",
                  title: "FastAPI Basics & Swagger UI",
                  lesson: "Initialize a clean FastAPI server, Routing, Path/Query Params, Swagger UI, and API tests with TestClient.",
                  homework: "Must do: Build 3 GET/POST routes with 5 passing TestClient checks. Should do: 2 easy Sorting problems."
                },
                {
                  num: "Session 27",
                  title: "Data Validation with Pydantic",
                  lesson: "Strict request/response validation using Pydantic schemas (also used for LLM Structured Outputs later).",
                  homework: "Must do: Define Create/Update/Response schemas + tests verifying 422 responses on bad input."
                }
              ]
            },
            {
              label: "CRUD DB & Early Cloud API",
              detail: "(Full PostgreSQL CRUD API, First Cloud Deployment)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Session 28",
                  title: "Full CRUD API with PostgreSQL",
                  lesson: "Wire FastAPI to the PostgreSQL ORM layer — complete tested Create, Read, Update, Delete & search endpoints.",
                  homework: "Must do: Complete all 4 CRUD endpoints + 100% passing API integration tests."
                },
                {
                  num: "Session 29",
                  title: "First Cloud Deployment of the API",
                  lesson: "Deploy FastAPI + PostgreSQL live to Cloud early to validate real-world Internet execution.",
                  homework: "Must do: Verify public Cloud Swagger UI & run live CRUD calls (Done when: live API URL works end-to-end)."
                }
              ]
            },
            {
              label: "First AI & Login Security 1",
              detail: "(S30: First AI + Key Safety/Limits | S31: Login/Hash/JWT)",
              quarterIdx: 2,
              sessions: [
                {
                  num: "Session 30",
                  title: "First AI Feature, API Key Safety & Spending Limits",
                  lesson: "Add the first live LLM call via FastAPI; teach .env key hygiene, server-side-only calls, hard spending limits & rate limiting right away.",
                  homework: "Must do: Ship 1 useful AI endpoint live on Cloud with rate limiting and verified secret hygiene on GitHub."
                },
                {
                  num: "Session 31",
                  title: "Login Security 1: Registration, Hashing & Tokens",
                  lesson: "Secure password hashing, Sign-up/Login flows, and JWT Tokens. Quarter 3 milestone!",
                  homework: "Must do: Guard write & AI routes with JWT (401 without token) + Prepare for Quarter 3 Review."
                }
              ]
            }
          ]
        },
        {
          title: "Q4: Frontend & Launch",
          span: "Sessions 32 – 42",
          items: [
            {
              label: "Security 2 & React (2 S.)",
              detail: "(Roles/CORS/Uploads, React 1 Props, React 2 State/Effects)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Session 32",
                  title: "Login Security 2: Roles, CORS & File Uploads",
                  lesson: "Role-Based Access Control (RBAC), strict CORS for Frontend, and image/document uploads.",
                  homework: "Must do: Implement Admin/User permissions & tested file uploads. Should do: 2 Tree problems."
                },
                {
                  num: "Session 33",
                  title: "React 1: Components & Props",
                  lesson: "Thinking in reusable Components, JSX, and passing type-safe data through Props.",
                  homework: "Must do: Build 4 core UI components for the project with clean TypeScript Props."
                },
                {
                  num: "Session 34",
                  title: "React 2: State & Effects",
                  lesson: "Interactive UI state with useState and syncing side effects cleanly with useEffect.",
                  homework: "Must do: Implement interactive filters and detail modals with clean state updates."
                }
              ]
            },
            {
              label: "Next.js, API Sync & Forms",
              detail: "(App Router, Backend Sync, Forms & Data Changes)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Session 35",
                  title: "Next.js, Routing & Server/Client Components",
                  lesson: "App Router layout, multi-page navigation, Dynamic Routes (/items/[id]), and Server vs Client Components.",
                  homework: "Must do: Complete multi-page layout + dynamic /items/[id] detail page. Should do: 2 BFS/DFS problems."
                },
                {
                  num: "Session 36",
                  title: "Connecting Frontend & Backend",
                  lesson: "Fetch real data from the live FastAPI Cloud backend into Next.js with Loading, Empty, and Error states.",
                  homework: "Must do: Render live PostgreSQL records & connect the Session 30 AI widget directly in Next.js."
                },
                {
                  num: "Session 37",
                  title: "Forms & Data Changes",
                  lesson: "Controlled forms, input validation, and real-time UI updates after Create/Update/Delete.",
                  homework: "Must do: Finish Create/Edit/Delete forms synced end-to-end with FastAPI & PostgreSQL."
                }
              ]
            },
            {
              label: "Login UI & Advanced TS",
              detail: "(Login/Protected Routes, Advanced TS Applied)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Session 38",
                  title: "Login Pages & Protected Routes",
                  lesson: "Integrate Login/Register UI, persist auth sessions safely, and protect private routes.",
                  homework: "Must do: Verify login, logout, and expired-token handling on the live Vercel preview."
                },
                {
                  num: "Session 39",
                  title: "Advanced TypeScript Applied to the Project",
                  lesson: "Apply Generics (<T>), Union/Intersection, Type Narrowing, and Utility Types (Partial, Pick, Omit) directly in the project.",
                  homework: "Must do: Build a generic apiClient<T> helper & eliminate all 'any' types across the frontend."
                }
              ]
            },
            {
              label: "UI Polish, Tests & Launch",
              detail: "(Responsive/UI Kit, E2E Security, S42: Public Launch)",
              quarterIdx: 3,
              sessions: [
                {
                  num: "Session 40",
                  title: "Responsive Design & UI Components (Shadcn/UI)",
                  lesson: "Integrate commercial-grade UI components (Shadcn/UI) and optimize mobile & desktop layouts.",
                  homework: "Must do: Upgrade buttons, forms, and dialogs with Shadcn/UI & verify mobile responsiveness."
                },
                {
                  num: "Session 41",
                  title: "End-to-End Testing & Security Check",
                  lesson: "Test full Next.js ↔ FastAPI ↔ PostgreSQL ↔ AI flows, audit auth permissions, CORS, and env vars.",
                  homework: "Must do: Complete QA checklist, fix edge bugs, and prepare architecture notes for walkthrough."
                },
                {
                  num: "Session 42",
                  title: "Year 1 Milestone: Public Launch with Real Users",
                  lesson: "Launch live on Vercel + Cloud for real users; conduct a deep-dive technical walkthrough explaining every layer built in Year 1.",
                  homework: "Must do: Publish Year 1 summary on GitHub & hold Quarter 4 Review (deciding Year 2 weight)."
                }
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Q3 Goal", detail: "(Live API + Login + First AI)" },
        { label: "Year 1 Goal (Q4)", detail: "(Public App + Deep Walkthrough)" }
      ]
    },
    {
      id: "ai-engineer",
      theme: "green",
      icon: "ai-chip",
      title: "AI Engineer, RAG & Agents",
      span: "Q5–Q8 • Sessions 43 – 84",
      subBranches: [
        {
          title: "Q5–Q6: ML & Deep Learning",
          span: "Sessions 43 – 64",
          items: [
            {
              label: "Data & Math for AI (2 S.)",
              detail: "(NumPy, Pandas, EDA, Math 1 Vectors, Math 2 Stats/Grad)",
              quarterIdx: 4,
              sessions: [
                {
                  num: "Session 43",
                  title: "NumPy Matrix Computing",
                  lesson: "ndarray, Broadcasting, Vectorization, and matrix/vector ops (foundation for Embeddings).",
                  homework: "Must do: Implement vector similarity in pure NumPy & benchmark vs Python loops. Should do: 2 medium Heap/Graph problems."
                },
                {
                  num: "Session 44",
                  title: "Pandas Data Wrangling",
                  lesson: "DataFrames, Missing Values, filtering, GroupBy, and merging real-world tables.",
                  homework: "Must do: Clean the dataset for the project's predictive feature and export a clean CSV."
                },
                {
                  num: "Session 45",
                  title: "Data Exploration & Visualization (EDA)",
                  lesson: "Exploratory Data Analysis and trend charts with Matplotlib & Seaborn.",
                  homework: "Must do: Build an EDA notebook with 4 key charts and clear written insights."
                },
                {
                  num: "Session 46",
                  title: "Math 1: Vectors & Matrices",
                  lesson: "Code-first Linear Algebra intuition: Dot Product, Cosine Similarity, and matrix multiplication in AI.",
                  homework: "Must do: Build a mini vector-similarity search helper in pure NumPy."
                },
                {
                  num: "Session 47",
                  title: "Math 2: Statistics, Derivatives & Gradient Descent",
                  lesson: "Probability/statistics intuition, derivatives, and coding Gradient Descent from scratch.",
                  homework: "Must do: Code a simple Gradient Descent loop in NumPy and plot loss convergence."
                }
              ]
            },
            {
              label: "Machine Learning → Web App",
              detail: "(ML Core, Linear/Logistic, RF, Eval/Pipelines, Boosting/PCA, Web)",
              quarterIdx: 4,
              sessions: [
                {
                  num: "Session 48",
                  title: "Machine Learning Fundamentals",
                  lesson: "Supervised vs Unsupervised learning, Train/Val/Test splits, and preventing Overfitting / Underfitting.",
                  homework: "Must do: Build a leak-free Train/Val/Test split pipeline on the project dataset."
                },
                {
                  num: "Session 49",
                  title: "Linear Regression",
                  lesson: "Predict continuous values (price/revenue), MSE loss, and interpret RMSE/R².",
                  homework: "Must do: Train a baseline regression model and record evaluation scores."
                },
                {
                  num: "Session 50",
                  title: "Logistic Regression & Classification",
                  lesson: "Binary classification, Sigmoid probabilities, Feature Scaling, and Encoding.",
                  homework: "Must do: Build a binary classifier and compare accuracy before/after scaling."
                },
                {
                  num: "Session 51",
                  title: "Decision Trees & Random Forest",
                  lesson: "Decision Trees, Bagging Ensemble (Random Forest) in Scikit-learn, and Feature Importance.",
                  homework: "Must do: Train Random Forest and plot the most influential features."
                },
                {
                  num: "Session 52",
                  title: "Model Evaluation & Pipelines",
                  lesson: "Confusion Matrix, Precision/Recall/F1-Score, Cross-Validation, and Scikit-learn Pipelines.",
                  homework: "Must do: Package preprocessing + best model into one reusable Pipeline."
                },
                {
                  num: "Session 53",
                  title: "Overview: Gradient Boosting, Clustering & PCA",
                  lesson: "XGBoost/LightGBM for tabular data, K-Means clustering, and PCA visualization. Quarter 5 milestone!",
                  homework: "Must do: Benchmark XGBoost vs Random Forest + prepare for Quarter 5 Review."
                },
                {
                  num: "Session 54",
                  title: "Machine Learning Model in the Web App",
                  lesson: "Export model (.joblib), build a tested FastAPI prediction route, and display predictions in Next.js.",
                  homework: "Must do: Deploy the live ML prediction feature to Cloud (Done when: Web form returns live predictions)."
                }
              ]
            },
            {
              label: "PyTorch & Computer Vision",
              detail: "(Neural Nets, PyTorch, Training Loop, CNNs, Transfer/YOLO)",
              quarterIdx: 5,
              sessions: [
                {
                  num: "Session 55",
                  title: "Neural Networks (MLP)",
                  lesson: "Perceptron, Multi-Layer Perceptron, activations (ReLU, Softmax), and Backpropagation.",
                  homework: "Must do: Trace a small forward/backward pass in code. Should do: 2 medium Backtracking/DP problems."
                },
                {
                  num: "Session 56",
                  title: "PyTorch Fundamentals",
                  lesson: "PyTorch Tensors, CPU/GPU compute, Autograd, and Dataset/DataLoader.",
                  homework: "Must do: Implement a custom Dataset & DataLoader ready for batch training."
                },
                {
                  num: "Session 57",
                  title: "Training Neural Networks",
                  lesson: "Standard PyTorch Training Loop with nn.Module, Cross-Entropy, Adam optimizer, and checkpoints.",
                  homework: "Must do: Train a PyTorch model, plot Train/Val loss curves, and save best weights."
                },
                {
                  num: "Session 58",
                  title: "Computer Vision with CNNs",
                  lesson: "Convolutional layers (Conv2d), Pooling, and real-world image classification.",
                  homework: "Must do: Train a CNN classifier with Data Augmentation and log test accuracy."
                },
                {
                  num: "Session 59",
                  title: "Transfer Learning & Object Detection (YOLO)",
                  lesson: "Pre-trained ResNet/EfficientNet backbones and real-time object detection with YOLOv8/v11.",
                  homework: "Must do: Run YOLO detection on custom images and output bounding-box JSON."
                }
              ]
            },
            {
              label: "NLP & Transformers (2 S.)",
              detail: "(Embeddings, Self-Attention, Mini-Model, HF Fine-tune, Web)",
              quarterIdx: 5,
              sessions: [
                {
                  num: "Session 60",
                  title: "Text Processing & Word Embeddings",
                  lesson: "Text preprocessing, Tokenization, and semantic Word Embeddings.",
                  homework: "Must do: Inspect tokenizer outputs and visualize cosine similarity across word pairs."
                },
                {
                  num: "Session 61",
                  title: "Transformers 1: Self-Attention",
                  lesson: "Deep dive into Self-Attention (Q, K, V) — the engine behind GPT, Gemini, and BERT.",
                  homework: "Must do: Code a minimal Self-Attention layer in PyTorch and explain it aloud."
                },
                {
                  num: "Session 62",
                  title: "Transformers 2: Building & Testing a Small Model",
                  lesson: "Assemble a mini-Transformer block in PyTorch, train on a toy task, and test its outputs.",
                  homework: "Must do: Train & test the mini-Transformer and write a half-page summary of how it works."
                },
                {
                  num: "Session 63",
                  title: "Hugging Face & Fine-Tuning",
                  lesson: "Use Hugging Face transformers to load open-source models and fine-tune (PhoBERT / RoBERTa).",
                  homework: "Must do: Compare test-set accuracy before and after fine-tuning."
                },
                {
                  num: "Session 64",
                  title: "Quarter 6 Milestone: Image or Text Model in the App",
                  lesson: "Ship live image YOLO detection or comment sentiment analysis into the Web App with tests. Quarter 6 milestone!",
                  homework: "Must do: Deploy CV/NLP feature live to Cloud & hold Quarter 6 Review."
                }
              ]
            }
          ]
        },
        {
          title: "Q7–Q8: GenAI, Agents & Finale",
          span: "Sessions 65 – 84",
          items: [
            {
              label: "LLMs, pgvector RAG & Eval",
              detail: "(Deep LLMs, Prompting, pgvector, RAG 1–2, Eval & Guardrails)",
              quarterIdx: 6,
              sessions: [
                {
                  num: "Session 65",
                  title: "Large Language Models & APIs in Depth",
                  lesson: "Tokens, Context Window, Temperature, Top-p, and clean multi-provider OpenAI / Gemini / Claude wrappers.",
                  homework: "Must do: Benchmark latency, quality & token cost across 2 models. Should do: 1 timed Mock Interview/month."
                },
                {
                  num: "Session 66",
                  title: "Prompting & Structured Outputs",
                  lesson: "Few-shot, Chain-of-Thought (CoT), and strict Pydantic JSON Structured Outputs.",
                  homework: "Must do: Build 3 structured-output prompts backed by pytest schema checks."
                },
                {
                  num: "Session 67",
                  title: "Embeddings & Vector Search with pgvector",
                  lesson: "Generate semantic embeddings and enable pgvector right inside the project's PostgreSQL database.",
                  homework: "Must do: Add a vector column in PostgreSQL, insert 20 passages, and run semantic search."
                },
                {
                  num: "Session 68",
                  title: "RAG 1: Document Import & Chunking",
                  lesson: "Parse PDF, Word, and Web documents with context-preserving Chunking strategies.",
                  homework: "Must do: Build an ingestion pipeline loading a real PDF into PostgreSQL pgvector with page metadata."
                },
                {
                  num: "Session 69",
                  title: "RAG 2: Hybrid Search, Re-ranking & Citations",
                  lesson: "Hybrid Search (SQL keywords + pgvector semantics), Re-ranking, and answers with exact source citations.",
                  homework: "Must do: Upgrade the Q&A endpoint to return document titles and page citations."
                },
                {
                  num: "Session 70",
                  title: "Evaluation (RAGAS) & Guardrails",
                  lesson: "Measure faithfulness & relevance with RAGAS right after RAG; enforce refusal rules when evidence is missing.",
                  homework: "Must do: Create a 15-question golden test set and score the RAG pipeline before adding agents."
                }
              ]
            },
            {
              label: "Workflows, Memory & Streaming",
              detail: "(LangChain, Chat Memory, Function Calling, S74: Live Stream)",
              quarterIdx: 6,
              sessions: [
                {
                  num: "Session 71",
                  title: "AI Workflows with LangChain",
                  lesson: "Compose clean LCEL chains, manage reusable prompt templates, and structure modular AI pipelines.",
                  homework: "Must do: Refactor the RAG pipeline into clean, testable LCEL chains."
                },
                {
                  num: "Session 72",
                  title: "Conversation Memory",
                  lesson: "Persist short-term chat history and long-term Summarization Memory directly in PostgreSQL.",
                  homework: "Must do: Support multiple saved chat threads that reload cleanly from PostgreSQL."
                },
                {
                  num: "Session 73",
                  title: "Function Calling & Tool Use",
                  lesson: "Let LLMs safely call Python functions, run read-only PostgreSQL queries, or invoke external APIs.",
                  homework: "Must do: Build 2 reliable Tools for the assistant (e.g., DB lookup + calculator)."
                },
                {
                  num: "Session 74",
                  title: "Quarter 7 Milestone: Assistant with Live Streaming",
                  lesson: "Server-Sent Events (SSE) streaming tokens live with citations from FastAPI to Next.js. Quarter 7 milestone!",
                  homework: "Must do: Deploy streaming RAG assistant to Cloud & hold Quarter 7 Review."
                }
              ]
            },
            {
              label: "AI Agents, Local LLM & Multimodal",
              detail: "(ReAct Agents, LangGraph Multi-Agent, Ollama/LoRA, Multimodal)",
              quarterIdx: 7,
              sessions: [
                {
                  num: "Session 75",
                  title: "AI Agents (ReAct)",
                  lesson: "Design ReAct Agents that plan multi-step actions, pick tools, and self-correct on errors.",
                  homework: "Must do: Build a ReAct Agent combining RAG docs + PostgreSQL tools. Should do: 1 Mock Interview."
                },
                {
                  num: "Session 76",
                  title: "Multi-Agent Systems with LangGraph",
                  lesson: "Coordinate specialized Agents (researcher, verifier, writer) via stateful graphs in LangGraph.",
                  homework: "Must do: Implement a 2–3 agent LangGraph workflow and document its state diagram."
                },
                {
                  num: "Session 77",
                  title: "Local Models (Ollama) & LoRA Fine-Tuning",
                  lesson: "Run private offline LLMs with Ollama (Llama/Qwen) and understand LoRA/QLoRA fine-tuning.",
                  homework: "Must do: Add an env toggle switching cleanly between Cloud LLM and local Ollama."
                },
                {
                  num: "Session 78",
                  title: "Multimodal AI: Images & Voice",
                  lesson: "Combine Text, Vision-Language Models (image Q&A), and Voice (STT/TTS).",
                  homework: "Must do: Add image Q&A or voice input into the web assistant."
                }
              ]
            },
            {
              label: "Docker, Tuning & Final Launch",
              detail: "(Docker, Cost Tuning, Final Backend/UI, Security, Portfolio)",
              quarterIdx: 7,
              sessions: [
                {
                  num: "Session 79",
                  title: "Docker & docker-compose",
                  lesson: "Write Dockerfiles and docker-compose (FastAPI + PostgreSQL/pgvector) for reproducible environments.",
                  homework: "Must do: Boot the entire stack locally with one `docker compose up` command."
                },
                {
                  num: "Session 80",
                  title: "Performance & Cost Tuning",
                  lesson: "Semantic Caching for repeated queries, async Background Tasks, and a Token cost dashboard.",
                  homework: "Must do: Benchmark latency and token spend before vs after enabling Semantic Caching."
                },
                {
                  num: "Session 81",
                  title: "Final Project 1: AI Backend",
                  lesson: "Finalize the complete backend AI stack (ML + CV/NLP + pgvector RAG + Multi-Agent) on FastAPI.",
                  homework: "Must do: Audit logs, harden error handling, and confirm all backend tests pass."
                },
                {
                  num: "Session 82",
                  title: "Final Project 2: User Interface",
                  lesson: "Polish the Next.js + TS AI experience (Document Upload, Streaming Chat, Source Citations, Dashboard).",
                  homework: "Must do: Complete mobile & desktop UX polish across every screen."
                },
                {
                  num: "Session 83",
                  title: "System Testing & AI Security",
                  lesson: "End-to-end testing, Prompt Injection defense, API key audit, and GitHub Actions CI.",
                  homework: "Must do: Pass Prompt Injection test suite & enable automatic CI tests on every GitHub push."
                },
                {
                  num: "Session 84",
                  title: "Final Deployment, Portfolio & Presentation",
                  lesson: "Deploy the complete Fullstack AI product to Cloud, polish Portfolio & CV, and present the capstone defense.",
                  homework: "Must do: Publish the final Portfolio + demo walkthrough video ready for internship applications."
                }
              ]
            }
          ]
        }
      ],
      bottomOutcome: [
        { label: "Q5–Q6 Goals", detail: "(ML & CV/NLP in Web App)" },
        { label: "Year 2 Goal (Q7–Q8)", detail: "(RAG/Agents + Portfolio)" }
      ]
    }
  ]
};
