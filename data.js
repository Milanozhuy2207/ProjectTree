window.UI_TEXT = {
  vi: {
    docTitle: "Sơ đồ Lộ trình 84 Buổi (v2.0): Fullstack Web & AI Engineer",
    rootTitle: "Fullstack Web & AI Engineer",
    rootSubtitle: "Lộ trình 1-1 (84 buổi) • Git/GitHub từ Buổi 9 • PostgreSQL + pgvector • Test & Deploy sớm",
    paceLabel: "Kế hoạch thời gian:",
    paceOptions: {
      2: "2 buổi/tuần",
      3: "3 buổi/tuần",
      4: "4 buổi/tuần"
    },
    paceSummary: (w1, m1, wt, mt) =>
      `Chặng 1 (42 buổi): ~${w1} tuần (~${m1} tháng)  •  Toàn khóa (84 buổi): ~${wt} tuần (~${mt} tháng)`,
    cornerNote: "Bấm vào từng mục để xem bài học & bài tập",
    btnFeedback: "Góp ý",
    btnPrint: "🖨️ PDF",
    footerLegend:
      "Mục tiêu Chặng 1 (Buổi 42): Tự xây dựng Web chạy thật + giải thích sâu kiến trúc  •  Chặng 2 (Buổi 43–84): Chuyên sâu AI Engineer",
    detailSessionsTitle: "Chi tiết từng buổi học & Bài tập gửi sau buổi",
    lessonLabel: "Nội dung buổi học",
    homeworkLabel: "Bài tập gửi sau buổi",
    detailFeedbackCta: "Góp ý về mục này",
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
    docTitle: "84-Session Roadmap Tree (v2.0): Fullstack Web & AI Engineer",
    rootTitle: "Fullstack Web & AI Engineer",
    rootSubtitle: "1-on-1 Roadmap (84 Sessions) • Git/GitHub from S9 • PostgreSQL + pgvector • Early Test & Deploy",
    paceLabel: "Time Plan:",
    paceOptions: {
      2: "2/wk",
      3: "3/wk",
      4: "4/wk"
    },
    paceSummary: (w1, m1, wt, mt) =>
      `Stage 1 (42): ~${w1} wks (~${m1} mos)  •  Full 84: ~${wt} wks (~${mt} mos)`,
    cornerNote: "Click any item for lessons & homework",
    btnFeedback: "Feedback",
    btnPrint: "🖨️ PDF",
    footerLegend:
      "Stage 1 Goal (Session 42): Working live website + deep technical explanation  •  Stage 2 (Sessions 43–84): AI Engineer",
    detailSessionsTitle: "Session Details & Post-Session Homework",
    lessonLabel: "In-Class Lesson",
    homeworkLabel: "Post-Session Homework",
    detailFeedbackCta: "Give feedback on this topic",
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
              label: "Python Cốt lõi",
              detail: "(Biến, If/Else, Vòng lặp, List/Tuple, Dict/JSON & assert test nhẹ)",
              sessions: [
                {
                  num: "Buổi 1",
                  title: "Làm quen Python, Biến & Nhập/Xuất",
                  lesson: "Thiết lập nhanh VS Code & Python (chưa cài Git/venv để buổi đầu thật nhẹ nhàng). Viết chương trình Python đầu tiên với biến, kiểu dữ liệu cơ bản (int, float, str, bool) và print/input.",
                  homework: "Viết script tương tác nhỏ nhập thông tin hồ sơ dự án và in ra màn hình gọn đẹp."
                },
                {
                  num: "Buổi 2",
                  title: "Cấu trúc Rẽ nhánh & Luật kiểm tra",
                  lesson: "Toán tử logic và câu lệnh điều kiện if / elif / else. Xây dựng bộ quy tắc kiểm tra dữ liệu đầu vào cho dự án.",
                  homework: "Bổ sung 5 luật kiểm tra dữ liệu biên (số âm, chuỗi rỗng, định dạng email) vào script dự án."
                },
                {
                  num: "Buổi 3",
                  title: "Vòng lặp & Tối ưu List Comprehension",
                  lesson: "Vòng lặp for, while, break, continue và viết code ngắn gọn chuẩn Python với List Comprehension.",
                  homework: "Xây dựng menu dòng lệnh chạy lặp liên tục kèm lọc danh sách dữ liệu bằng List Comprehension."
                },
                {
                  num: "Buổi 4",
                  title: "List, Tuple & Kiểm thử nhẹ (assert)",
                  lesson: "Thao tác thêm, sửa, xóa, sắp xếp, cắt lát (slicing) với List/Tuple; làm quen viết kiểm thử nhỏ đầu tiên bằng câu lệnh assert có sẵn của Python.",
                  homework: "Hoàn thiện bộ lọc & sắp xếp dữ liệu dự án kèm ít nhất 5 dòng assert kiểm tra kết quả đúng."
                },
                {
                  num: "Buổi 5",
                  title: "Dictionary, Set & Tư duy JSON",
                  lesson: "Cấu trúc Key-Value lồng nhau (nền tảng dữ liệu JSON cho Web & AI), tập hợp Set loại trùng lặp và kiểm thử logic truy xuất bằng assert.",
                  homework: "Thiết kế cấu trúc Dictionary lồng nhau cho thực thể chính của dự án kèm bộ kiểm tra trường thiếu."
                }
              ]
            },
            {
              label: "Hàm, File, venv & pytest",
              detail: "(def, Type Hints, Lambda, JSON/CSV, venv/pip, pytest, Try/Except)",
              sessions: [
                {
                  num: "Buổi 6",
                  title: "Hàm (def), Scope & Type Hints",
                  lesson: "Tách logic thành các hàm tái sử dụng, hiểu phạm vi biến (Scope), viết Type Hints chuẩn và gom các kiểm thử assert thành hàm test riêng.",
                  homework: "Tái cấu trúc toàn bộ code Buổi 1–5 thành các hàm có Type Hints rõ ràng kèm ít nhất 8 kiểm thử."
                },
                {
                  num: "Buổi 7",
                  title: "Hàm Nâng cao & Xử lý Chuỗi",
                  lesson: "*args, **kwargs, hàm ẩn danh lambda, map/filter và chuẩn hóa chuỗi văn bản (tìm kiếm không phân biệt hoa thường, cắt khoảng trắng).",
                  homework: "Xây dựng hàm tìm kiếm & chuẩn hóa văn bản linh hoạt cho dự án, kiểm thử các trường hợp chuỗi lỗi."
                },
                {
                  num: "Buổi 8",
                  title: "File JSON/CSV, venv/pip, pytest & Bắt lỗi",
                  lesson: "Đọc/ghi dữ liệu ra file JSON/CSV, xử lý ngoại lệ (try / except / finally); tạo môi trường ảo (venv), cài pytest qua pip và xuất requirements.txt để chốt bản CLI đầu tiên (v0.1).",
                  homework: "Chuyển toàn bộ kiểm thử sang thư mục tests/ chạy xanh bằng pytest và hoàn thiện bản CLI lưu bền vững."
                }
              ]
            },
            {
              label: "OOP & Git/GitHub (từ Buổi 9)",
              detail: "(Git/GitHub v0.1, Class, Object, Đóng gói, Kế thừa, Đa hình, ABC)",
              sessions: [
                {
                  num: "Buổi 9",
                  title: "Git/GitHub (v0.1) & Nhập môn OOP",
                  lesson: "Khởi tạo Git & GitHub (.gitignore, git init/add/commit/push) để lưu thành quả 8 buổi GĐ 1 làm mốc v0.1 trước khi nâng cấp; sau đó làm quen OOP (Class, Object, __init__, self).",
                  homework: "Chuyển thực thể chính từ Dictionary sang Class kèm 3 phương thức cơ bản, chạy pytest và commit/push lên GitHub."
                },
                {
                  num: "Buổi 10",
                  title: "Thuộc tính, Phương thức & Dunder",
                  lesson: "Phân biệt biến Class vs biến Instance, viết phương thức xử lý nghiệp vụ và tùy biến hiển thị (__str__, __repr__) kèm thói quen commit mỗi buổi.",
                  homework: "Thêm bộ đếm/thống kê cấp Class, chuẩn hóa __str__ / __repr__ và push commit gọn gàng lên GitHub."
                },
                {
                  num: "Buổi 11",
                  title: "Tính Đóng gói & @property",
                  lesson: "Bảo vệ thuộc tính nhạy cảm (Public/Private), dùng @property Getter/Setter để chặn dữ liệu sai ngay khi gán.",
                  homework: "Áp dụng @property kiểm tra dữ liệu hợp lệ (VD: giá > 0, trạng thái hợp lệ), viết pytest bắt lỗi ValueError và push lên GitHub."
                },
                {
                  num: "Buổi 12",
                  title: "Tính Kế thừa & super()",
                  lesson: "Tái sử dụng mã giữa lớp cha – lớp con, ghi đè phương thức (Method Overriding) và gọi logic lớp cha bằng super().",
                  homework: "Mở rộng ít nhất 2 lớp con chuyên biệt cho dự án kèm test kế thừa và push lên GitHub."
                },
                {
                  num: "Buổi 13",
                  title: "Đa hình & Trừu tượng (abc)",
                  lesson: "Tính Đa hình (Polymorphism) và thiết kế giao diện chuẩn bằng Abstract Base Class (module abc) để dễ thay thế tầng lưu trữ.",
                  homework: "Thiết kế lớp trừu tượng StorageInterface để dự án có thể đổi từ JSON sang PostgreSQL mà không sửa logic chính."
                }
              ]
            },
            {
              label: "Tái cấu trúc, Git Branch & Test",
              detail: "(git branch/merge, hệ Class chuẩn + bộ pytest tự động v0.2)",
              sessions: [
                {
                  num: "Buổi 14",
                  title: "Tái cấu trúc OOP & Git Branch/Merge",
                  lesson: "Thực hành tách nhánh (git branch) để tái cấu trúc toàn bộ dự án thành models/, services/, tests/ sạch sẽ, review code rồi merge vào main.",
                  homework: "Viết README giải thích sơ đồ các Class, chạy xanh toàn bộ pytest và gắn mốc v0.2 trên GitHub."
                }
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
                {
                  num: "Buổi 15",
                  title: "Tư duy Database & PostgreSQL",
                  lesson: "Phân biệt dữ liệu trên RAM vs Ổ cứng, SQL vs NoSQL và lý do chọn PostgreSQL (chuẩn công nghiệp, mở rộng sang pgvector cho AI).",
                  homework: "Viết bảng so sánh nhanh và liệt kê toàn bộ loại dữ liệu dự án cần lưu trữ lâu dài."
                },
                {
                  num: "Buổi 16",
                  title: "Thiết kế Lược đồ (ERD)",
                  lesson: "Xác định thực thể, Khóa chính (Primary Key), Khóa ngoại (Foreign Key) và thiết kế quan hệ 1-1, 1-N, N-N cho dự án.",
                  homework: "Vẽ sơ đồ ERD hoàn chỉnh của dự án (ít nhất 3 bảng liên kết) và đưa vào README trên GitHub."
                }
              ]
            },
            {
              label: "Cú pháp PostgreSQL",
              detail: "(CREATE, INSERT, SELECT, WHERE, UPDATE, GROUP BY)",
              sessions: [
                {
                  num: "Buổi 17",
                  title: "SQL Cốt lõi trên PostgreSQL",
                  lesson: "Cài đặt/kết nối PostgreSQL, tạo bảng (CREATE TABLE), thêm dữ liệu (INSERT) và truy vấn lọc/sắp xếp (SELECT, WHERE, ORDER BY).",
                  homework: "Viết file schema.sql khởi tạo các bảng dự án kèm 10 câu truy vấn lọc dữ liệu thực tế."
                },
                {
                  num: "Buổi 18",
                  title: "Cập nhật, Xóa & Thống kê SQL",
                  lesson: "Thao tác UPDATE, DELETE an toàn, ràng buộc NOT NULL/UNIQUE và tổng hợp báo cáo với GROUP BY, COUNT, SUM, AVG.",
                  homework: "Viết 5 câu truy vấn thống kê báo cáo (tổng hợp theo danh mục/thời gian) và kiểm thử dữ liệu biên."
                }
              ]
            },
            {
              label: "JOIN & Tối ưu Index",
              detail: "(INNER JOIN, LEFT JOIN, truy vấn đa bảng & Index)",
              sessions: [
                {
                  num: "Buổi 19",
                  title: "Liên kết Đa bảng & Index",
                  lesson: "Ghép bảng bằng INNER JOIN, LEFT JOIN; hiểu cách Index tăng tốc truy vấn và đọc kế hoạch thực thi cơ bản (EXPLAIN).",
                  homework: "Viết 5 truy vấn JOIN nhiều bảng cho màn hình báo cáo của dự án và bổ sung Index cho cột tìm kiếm."
                }
              ]
            },
            {
              label: "Python ORM & Test DB",
              detail: "(SQLAlchemy / SQLModel ánh xạ Class + kiểm thử DB)",
              sessions: [
                {
                  num: "Buổi 20",
                  title: "Kết nối Python với PostgreSQL (ORM)",
                  lesson: "Ánh xạ Class OOP thành bảng PostgreSQL bằng SQLAlchemy / SQLModel và viết integration test cho các thao tác DB.",
                  homework: "Thay hoàn toàn tầng lưu JSON bằng PostgreSQL ORM, chạy xanh toàn bộ bộ test CRUD trên DB."
                }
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
              label: "JavaScript (5 buổi) & Deploy sớm",
              detail: "(Bỏ qua HTML/CSS cơ bản → ES6+, Mảng, DOM, Async/Fetch, DevTools)",
              sessions: [
                {
                  num: "Buổi 21",
                  title: "Kiến trúc Web, JS ES6+ & Deploy sớm",
                  lesson: "Bỏ qua HTML/CSS cơ bản (đã biết). Nắm nhanh HTTP/REST, vào thẳng JavaScript hiện đại (let/const, Arrow Function, Destructuring, Spread/Rest) đối chiếu từ Python và đưa trang JS đầu tiên lên mạng (GitHub Pages / Vercel).",
                  homework: "Viết script JS ES6+ chạy trực tiếp trên trang đã deploy và gửi link online kèm commit GitHub."
                },
                {
                  num: "Buổi 22",
                  title: "Làm chủ Mảng, Object & Test JS",
                  lesson: "Làm chủ map, filter, find, reduce và biến đổi dữ liệu JSON lồng nhau trong JS; làm quen viết test nhỏ bằng node --test.",
                  homework: "Viết module JS lọc, tìm kiếm, sắp xếp dữ liệu dự án kèm ít nhất 5 test chạy xanh."
                },
                {
                  num: "Buổi 23",
                  title: "Tương tác DOM, Sự kiện & State",
                  lesson: "Kết nối JavaScript với trình duyệt (DOM): bắt sự kiện click/input/submit, render danh sách động và quản lý trạng thái UI gọn gàng.",
                  homework: "Thêm thanh tìm kiếm trực tiếp, bộ lọc và thêm/xóa mục ngay trên trang web đang chạy online."
                },
                {
                  num: "Buổi 24",
                  title: "Bất đồng bộ (Async/Await & Fetch)",
                  lesson: "Promise, async/await, try/catch và gọi API thật bằng fetch; xử lý đầy đủ trạng thái Loading, Empty và Error.",
                  homework: "Kết nối trang web với 1 API công khai thật, xử lý lỗi mạng mượt mà và cập nhật bản deploy."
                },
                {
                  num: "Buổi 25",
                  title: "ES Modules, Debug DevTools & Hoàn thiện JS",
                  lesson: "Tổ chức code bằng ES Modules (import/export), thực hành debug chuyên nghiệp bằng Browser DevTools (Network tab, Breakpoints) và hoàn thiện ứng dụng JS thuần trước khi sang TypeScript.",
                  homework: "Tách gọn code JS thành các module sạch sẽ, kiểm tra luồng API qua tab Network và cập nhật bản live v0.3."
                }
              ]
            },
            {
              label: "TypeScript Tinh gọn",
              detail: "(Kiểu cơ bản & Interface khớp API; phần nâng cao học khi cần)",
              sessions: [
                {
                  num: "Buổi 26",
                  title: "TypeScript Cốt lõi (Tinh gọn)",
                  lesson: "Tư duy kiểm tra kiểu tĩnh (Static Typing), Type Inference và thiết lập tsconfig gọn nhẹ để bắt lỗi trước khi chạy.",
                  homework: "Chuyển 2 file tiện ích JS từ buổi trước sang TypeScript không còn lỗi biên dịch."
                },
                {
                  num: "Buổi 27",
                  title: "Interface & Type Alias khớp API",
                  lesson: "Định nghĩa khuôn mẫu dữ liệu Frontend khớp 100% với cấu trúc bảng PostgreSQL và JSON trả về từ Backend.",
                  homework: "Tạo bộ file types/ đầy đủ cho mọi thực thể của dự án (User, Item, AIResponse)."
                }
              ]
            },
            {
              label: "React Cốt lõi (4 buổi)",
              detail: "(Components, Props, State, useEffect, Form & Validation)",
              sessions: [
                {
                  num: "Buổi 34",
                  title: "Nhập môn React & Next.js (App Router)",
                  lesson: "Khởi tạo dự án Next.js + TypeScript + Tailwind; tư duy chia nhỏ giao diện thành Component và hiểu JSX / Server vs Client Component.",
                  homework: "Tách giao diện trang chủ thành 4 Component sạch sẽ (Header, Card, List, Footer) và chạy cục bộ."
                },
                {
                  num: "Buổi 35",
                  title: "React Props & State (useState)",
                  lesson: "Truyền dữ liệu an toàn kiểu qua Props, quản lý trạng thái tương tác bằng useState và luồng dữ liệu một chiều trong React.",
                  homework: "Xây dựng bộ lọc danh mục và modal xem chi tiết hoạt động mượt bằng Props & useState."
                },
                {
                  num: "Buổi 36",
                  title: "React useEffect & Kết nối FastAPI",
                  lesson: "Tải dữ liệu từ Backend FastAPI thật bằng useEffect + fetch, thiết kế đầy đủ 3 trạng thái: Loading, Empty và Error.",
                  homework: "Hiển thị danh sách dữ liệu thật từ PostgreSQL lên trang Next.js kèm nút tải lại khi lỗi mạng."
                },
                {
                  num: "Buổi 37",
                  title: "React Forms, Validation & Cập nhật UI",
                  lesson: "Controlled Inputs, kiểm tra dữ liệu form phía Frontend, gọi POST/PUT/DELETE và cập nhật giao diện tức thì.",
                  homework: "Hoàn thiện Form Thêm/Sửa/Xóa hoạt động đồng bộ hoàn toàn với Backend FastAPI."
                }
              ]
            },
            {
              label: "Next.js, Auth & UI Pro",
              detail: "(Đăng nhập, Dynamic Routes, TS Nâng cao khi cần, Shadcn/UI)",
              sessions: [
                {
                  num: "Buổi 38",
                  title: "Luồng Đăng nhập & Bảo vệ Trang",
                  lesson: "Xây dựng trang Đăng ký/Đăng nhập kết nối JWT Backend, lưu phiên đăng nhập an toàn và chặn truy cập trái phép.",
                  homework: "Hoàn thiện luồng đăng nhập/đăng xuất, bảo vệ trang quản trị và cập nhật bản deploy Vercel."
                },
                {
                  num: "Buổi 39",
                  title: "Dynamic Routes, Responsive & TS Thực chiến",
                  lesson: "Điều hướng đa trang (/items/[id]), tối ưu hiển thị điện thoại và áp dụng TS Generics/Union Types đúng chỗ đang dùng.",
                  homework: "Xây dựng trang chi tiết động /items/[id] và viết hàm apiClient<T> tái sử dụng bằng Generics."
                },
                {
                  num: "Buổi 40",
                  title: "Shadcn/UI & Gắn Khung AI Đầu tiên",
                  lesson: "Tích hợp thư viện Shadcn/UI nâng tầm giao diện thương mại và gắn giao diện gọi tính năng AI từ Buổi 31 lên trang Web.",
                  homework: "Chỉnh trang toàn bộ nút bấm/bảng/dialog bằng Shadcn/UI và test tính năng AI trực tiếp trên web."
                }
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
                {
                  num: "Buổi 28",
                  title: "Khởi tạo FastAPI & API TestClient",
                  lesson: "Dựng Server FastAPI chuẩn cấu trúc, Routing, Path/Query Params, Swagger UI và viết bài test API tự động bằng TestClient.",
                  homework: "Tạo 3 endpoint GET/POST cơ bản kèm 5 bài kiểm thử pytest TestClient chạy xanh."
                },
                {
                  num: "Buổi 29",
                  title: "Validate Dữ liệu với Pydantic",
                  lesson: "Kiểm soát chặt chẽ dữ liệu đầu vào/ra bằng Pydantic Schema (kết hợp OOP + Type Hints, cũng dùng cho AI Structured Output sau này).",
                  homework: "Định nghĩa đủ Create/Update/Response Schema cho dự án và viết test kiểm tra lỗi 422 khi gửi sai dữ liệu."
                }
              ]
            },
            {
              label: "CRUD PostgreSQL & AI Sớm",
              detail: "(Buổi 31: Gọi LLM đầu tiên + Bảo mật API Key & Giới hạn chi phí)",
              sessions: [
                {
                  num: "Buổi 30",
                  title: "API CRUD Kết nối PostgreSQL",
                  lesson: "Nối FastAPI với tầng PostgreSQL ORM từ Buổi 20, hoàn thiện đủ API Thêm, Xem, Sửa, Xóa kèm kiểm thử tự động.",
                  homework: "Hoàn thiện phân trang/tìm kiếm trên API CRUD và viết bộ test kiểm tra đủ 4 thao tác trên DB."
                },
                {
                  num: "Buổi 31",
                  title: "Tính năng AI đầu tiên & An toàn API Key",
                  lesson: "Tích hợp cuộc gọi LLM đầu tiên (OpenAI/Gemini) phía Backend FastAPI. Dạy kỹ bảo mật API Key (.env, không đẩy lên Git), thiết lập hạn mức chi tiêu (Spending Limits) và Rate Limiting.",
                  homework: "Xây dựng 1 endpoint AI hữu ích cho dự án (VD: tóm tắt/gợi ý mô tả), cài đặt rate limit và kiểm tra .env không bị lộ trên GitHub."
                }
              ]
            },
            {
              label: "Auth, RBAC & Deploy sớm",
              detail: "(JWT Auth, Phân quyền, Upload File & Deploy Backend sớm)",
              sessions: [
                {
                  num: "Buổi 32",
                  title: "Xác thực JWT & Phân quyền RBAC",
                  lesson: "Mã hóa mật khẩu an toàn, luồng Đăng ký/Đăng nhập bằng JWT Token và kiểm tra phân quyền người dùng (Admin/User).",
                  homework: "Bảo vệ các API sửa/xóa và API AI bằng JWT Token; viết test xác nhận request không có token trả về 401."
                },
                {
                  num: "Buổi 33",
                  title: "CORS, Upload File & Deploy Backend sớm",
                  lesson: "Cấu hình CORS cho Frontend, xử lý Upload ảnh/tài liệu và đưa Backend FastAPI + PostgreSQL lên Cloud chạy thật từ sớm.",
                  homework: "Kiểm tra Swagger UI trên link Cloud công khai và test upload + gọi API AI thành công."
                }
              ]
            },
            {
              label: "Test Toàn luồng & Bảo vệ C1",
              detail: "(Buổi 42: Web chạy thật + Học viên giải thích sâu kiến trúc)",
              sessions: [
                {
                  num: "Buổi 41",
                  title: "Kiểm thử Toàn luồng & Rà soát Bảo mật",
                  lesson: "Kiểm thử trọn luồng Next.js ↔ FastAPI ↔ PostgreSQL ↔ AI đầu tiên, rà soát lỗi biên, biến môi trường và bảo mật.",
                  homework: "Ghi lại checklist kiểm thử, sửa toàn bộ lỗi phát sinh và chuẩn bị sơ đồ giải thích luồng dữ liệu."
                },
                {
                  num: "Buổi 42",
                  title: "Nghiệm thu Chặng 1 & Thuyết trình Sâu",
                  lesson: "Đạt mục tiêu Chặng 1: Website chạy thực tế trên Internet và học viên tự giải thích sâu từng tầng kiến trúc (Frontend, API, PostgreSQL, Auth, AI).",
                  homework: "Hoàn thiện tài liệu tổng kết Chặng 1 trên GitHub kèm link demo chính thức trước khi bước vào Chặng 2."
                }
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
                {
                  num: "Buổi 43",
                  title: "Tính toán Ma trận với NumPy",
                  lesson: "Làm chủ ndarray, Broadcasting, Vectorization và các phép toán vector/ma trận (nền tảng trực tiếp của Embeddings).",
                  homework: "Viết hàm tính độ tương đồng vector bằng NumPy thuần và so sánh tốc độ với vòng lặp Python."
                },
                {
                  num: "Buổi 44",
                  title: "Xử lý Dữ liệu với Pandas",
                  lesson: "Thao tác DataFrame, xử lý dữ liệu thiếu (Missing Values), lọc, gom nhóm (GroupBy) và gộp nhiều bảng dữ liệu.",
                  homework: "Làm sạch tập dữ liệu thực tế cho bài toán dự đoán của dự án và xuất file dữ liệu sạch."
                },
                {
                  num: "Buổi 45",
                  title: "Khám phá & Trực quan hóa (EDA)",
                  lesson: "Phân tích dữ liệu khám phá (EDA), phát hiện ngoại lai và vẽ biểu đồ xu hướng với Matplotlib & Seaborn.",
                  homework: "Tạo notebook EDA với 4 biểu đồ chính kèm nhận xét rút ra từ dữ liệu."
                },
                {
                  num: "Buổi 46",
                  title: "Toán Trực quan cho AI qua Code",
                  lesson: "Hiểu trực giác toán học bằng code: Đại số tuyến tính (Dot Product, Cosine Similarity), Xác suất thống kê & Gradient Descent.",
                  homework: "Tự cài đặt vòng lặp Gradient Descent đơn giản bằng NumPy và vẽ biểu đồ hàm mất mát giảm dần."
                }
              ]
            },
            {
              label: "Machine Learning",
              detail: "(Scikit-learn, XGBoost, K-Means, PCA, Joblib → Web)",
              sessions: [
                {
                  num: "Buổi 47",
                  title: "Tư duy Machine Learning",
                  lesson: "Học có giám sát vs Không giám sát, chia tập Train/Val/Test, nhận biết & chống học vẹt (Overfitting) / học chưa tới.",
                  homework: "Thiết lập quy trình chia dữ liệu chuẩn không rò rỉ (Data Leakage) cho dataset dự án."
                },
                {
                  num: "Buổi 48",
                  title: "Hồi quy Tuyến tính (Linear Regression)",
                  lesson: "Xây dựng mô hình dự đoán giá trị liên tục (giá/doanh thu), hàm mất mát MSE và đọc ý nghĩa trọng số.",
                  homework: "Huấn luyện mô hình dự đoán cơ sở (baseline), ghi nhận chỉ số RMSE/R²."
                },
                {
                  num: "Buổi 49",
                  title: "Hồi quy Logistic & Phân loại",
                  lesson: "Bài toán phân loại nhị phân, hàm Sigmoid và kỹ thuật tiền xử lý đặc trưng (Feature Scaling & Encoding).",
                  homework: "Xây dựng pipeline tiền xử lý + phân loại nhị phân và so sánh kết quả trước/sau khi chuẩn hóa đặc trưng."
                },
                {
                  num: "Buổi 50",
                  title: "Cây Quyết định & Random Forest",
                  lesson: "Thuật toán Decision Tree và học kết hợp (Bagging / Random Forest) với Scikit-learn, phân tích Feature Importance.",
                  homework: "Huấn luyện Random Forest, vẽ biểu đồ các đặc trưng ảnh hưởng mạnh nhất đến dự đoán."
                },
                {
                  num: "Buổi 51",
                  title: "Gradient Boosting & XGBoost",
                  lesson: "Thuật toán mạnh nhất cho dữ liệu bảng: XGBoost / LightGBM và tinh chỉnh siêu tham số.",
                  homework: "Tối ưu siêu tham số XGBoost và lập bảng so sánh hiệu năng với các mô hình trước."
                },
                {
                  num: "Buổi 52",
                  title: "Học Không giám sát (K-Means & PCA)",
                  lesson: "Phân cụm dữ liệu/khách hàng tự động với K-Means Clustering và giảm chiều trực quan hóa bằng PCA.",
                  homework: "Tìm số cụm tối ưu (Elbow Method) và đặt tên ý nghĩa nghiệp vụ cho từng nhóm."
                },
                {
                  num: "Buổi 53",
                  title: "Đánh giá & Tối ưu Pipeline",
                  lesson: "Confusion Matrix, Accuracy, Precision, Recall, F1-Score, Cross-Validation và đóng gói Scikit-learn Pipeline.",
                  homework: "Đóng gói trọn bộ tiền xử lý + mô hình tốt nhất vào 1 Scikit-learn Pipeline duy nhất."
                },
                {
                  num: "Buổi 54",
                  title: "Tích hợp ML lên Web App đang chạy",
                  lesson: "Xuất mô hình (.joblib), tạo API dự đoán trên FastAPI kèm test và hiển thị kết quả trực quan trên giao diện Next.js.",
                  homework: "Deploy bản cập nhật có tính năng dự đoán ML lên Cloud và kiểm tra trực tiếp trên web."
                }
              ]
            },
            {
              label: "PyTorch & Vision",
              detail: "(Neural Net, CNN, ResNet, YOLOv8/v11)",
              sessions: [
                {
                  num: "Buổi 55",
                  title: "Mạng Nơ-ron Nhân tạo (MLP)",
                  lesson: "Kiến trúc Perceptron, mạng đa tầng (MLP), hàm kích hoạt (ReLU, Softmax) và cơ chế lan truyền ngược (Backpropagation).",
                  homework: "Mô phỏng luồng tính toán xuôi/ngược trên một mạng nơ-ron nhỏ và giải thích vai trò hàm kích hoạt."
                },
                {
                  num: "Buổi 56",
                  title: "Nhập môn PyTorch",
                  lesson: "Làm quen PyTorch Tensor, chạy trên CPU/GPU, đạo hàm tự động Autograd và nạp dữ liệu với Dataset/DataLoader.",
                  homework: "Viết Custom Dataset + DataLoader nạp dữ liệu chuẩn bị cho vòng lặp huấn luyện."
                },
                {
                  num: "Buổi 57",
                  title: "Huấn luyện Mạng Nơ-ron PyTorch",
                  lesson: "Viết Training Loop chuẩn bằng nn.Module, hàm mất mát Cross-Entropy, bộ tối ưu Adam và lưu trọng số tốt nhất.",
                  homework: "Huấn luyện mô hình PyTorch hoàn chỉnh, vẽ đường cong Train/Val Loss và lưu checkpoint."
                },
                {
                  num: "Buổi 58",
                  title: "Thị giác Máy tính với CNN",
                  lesson: "Mạng tích chập (CNN): lớp Conv2d, Pooling và xây dựng bộ phân loại hình ảnh thực tế.",
                  homework: "Huấn luyện mô hình CNN phân loại ảnh kèm kỹ thuật tăng cường dữ liệu (Data Augmentation)."
                },
                {
                  num: "Buổi 59",
                  title: "Học Chuyển giao & YOLOv8/v11",
                  lesson: "Tận dụng mô hình huấn luyện sẵn (ResNet/EfficientNet) và nhận diện vật thể thời gian thực với YOLOv8/v11.",
                  homework: "Chạy nhận diện vật thể YOLO trên tập ảnh tự chọn và xuất kết quả tọa độ JSON."
                }
              ]
            },
            {
              label: "NLP & Tích hợp Web",
              detail: "(Transformer, Hugging Face, PhoBERT → Web App)",
              sessions: [
                {
                  num: "Buổi 60",
                  title: "Nền tảng Xử lý Ngôn ngữ (NLP)",
                  lesson: "Tiền xử lý văn bản, tách từ (Tokenization) và biểu diễn từ thành vector ngữ nghĩa (Word Embeddings).",
                  homework: "Thử nghiệm bộ Tokenizer trên văn bản tiếng Việt/Anh và trực quan hóa độ gần ngữ nghĩa."
                },
                {
                  num: "Buổi 61",
                  title: "Kiến trúc Transformer & Self-Attention",
                  lesson: "Hiểu cơ chế Self-Attention (trái tim của GPT/Gemini/BERT) giúp AI nắm bắt ngữ cảnh câu văn.",
                  homework: "Viết đoạn code minh họa phép tính Attention weights đơn giản bằng PyTorch."
                },
                {
                  num: "Buổi 62",
                  title: "Hệ sinh thái Hugging Face",
                  lesson: "Sử dụng thư viện transformers, tải mô hình mã nguồn mở và chạy suy luận (Inference) nhanh gọn.",
                  homework: "Thử nghiệm 2 pipeline Hugging Face (phân loại cảm xúc & tóm tắt) và đo thời gian suy luận."
                },
                {
                  num: "Buổi 63",
                  title: "Tinh chỉnh (Fine-tune) Mô hình NLP",
                  lesson: "Fine-tune mô hình ngôn ngữ (PhoBERT / RoBERTa) cho bài toán phân loại cảm xúc hoặc trích xuất thông tin.",
                  homework: "Đánh giá độ chính xác mô hình trước và sau khi fine-tune trên tập test thực tế."
                },
                {
                  num: "Buổi 64",
                  title: "Tích hợp CV/NLP lên Web App",
                  lesson: "Đưa tính năng Upload ảnh nhận diện YOLO và phân tích bình luận tự động lên trang Web Next.js + FastAPI kèm test.",
                  homework: "Deploy bản nâng cấp CV/NLP lên Cloud và quay ngắn 1 phút demo kết quả."
                }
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
                {
                  num: "Buổi 65",
                  title: "Nguyên lý Chuyên sâu LLM & API",
                  lesson: "Đào sâu cơ chế Token, Context Window, Temperature, Top-p và chuẩn hóa lớp gọi đa nhà cung cấp (OpenAI / Gemini / Claude).",
                  homework: "Xây dựng bộ so sánh chất lượng, độ trễ và chi phí token giữa 2 mô hình trên cùng bài toán."
                },
                {
                  num: "Buổi 66",
                  title: "Prompt Engineering & Structured Outputs",
                  lesson: "Few-shot, Chain-of-Thought (CoT) và ép LLM trả về JSON đúng 100% theo Pydantic Schema.",
                  homework: "Thiết kế 3 mẫu Prompt có cấu trúc JSON đầu ra ổn định và viết pytest kiểm tra schema."
                },
                {
                  num: "Buổi 67",
                  title: "Embeddings & PostgreSQL pgvector",
                  lesson: "Chuyển văn bản thành vector ngữ nghĩa và bật mở rộng pgvector ngay trên chính cơ sở dữ liệu PostgreSQL đã học ở Chặng 1.",
                  homework: "Tạo cột vector trong PostgreSQL, nạp 20 đoạn văn mẫu và chạy truy vấn tìm kiếm ngữ nghĩa."
                },
                {
                  num: "Buổi 68",
                  title: "Kiến trúc RAG (Phần 1 – Nạp & Chunking)",
                  lesson: "Đọc tài liệu PDF, Word, Web; áp dụng chiến lược cắt đoạn (Chunking Strategies) giữ nguyên ngữ cảnh.",
                  homework: "Xây dựng pipeline nạp 1 tài liệu PDF thật vào PostgreSQL pgvector kèm metadata trang."
                },
                {
                  num: "Buổi 69",
                  title: "Kiến trúc RAG (Phần 2 – Hybrid & Trích dẫn)",
                  lesson: "Tìm kiếm kết hợp (Hybrid Search: SQL từ khóa + pgvector ngữ nghĩa), sắp xếp lại (Re-ranking) và trả lời có trích dẫn nguồn.",
                  homework: "Nâng cấp API hỏi đáp tài liệu hiển thị rõ tên tài liệu & số trang trích dẫn."
                }
              ]
            },
            {
              label: "LangChain & AI Agents",
              detail: "(LCEL, Chat Memory trên PostgreSQL, Tools, ReAct, LangGraph)",
              sessions: [
                {
                  num: "Buổi 70",
                  title: "Điều phối Luồng AI với LangChain",
                  lesson: "Xây dựng chuỗi xử lý LCEL Chains, quản lý Prompt Template sạch sẽ và tách luồng dữ liệu dễ bảo trì.",
                  homework: "Chuyển pipeline RAG hiện tại sang cấu trúc LCEL gọn gàng, dễ mở rộng."
                },
                {
                  num: "Buổi 71",
                  title: "Bộ nhớ Hội thoại Chatbot",
                  lesson: "Quản lý lịch sử hội thoại ngắn hạn & tóm tắt dài hạn (Summarization Memory) lưu trực tiếp xuống bảng PostgreSQL.",
                  homework: "Hoàn thiện tính năng tạo nhiều phiên chat và tải lại lịch sử trò chuyện cũ sau khi F5."
                },
                {
                  num: "Buổi 72",
                  title: "Function Calling & Tool Use",
                  lesson: "Lập trình cho LLM tự động quyết định gọi hàm Python, truy vấn dữ liệu PostgreSQL an toàn hoặc gọi API bên ngoài.",
                  homework: "Viết 2 công cụ (Tools) cho Chatbot (VD: tra cứu dữ liệu dự án trong DB + tính toán số liệu)."
                },
                {
                  num: "Buổi 73",
                  title: "Xây dựng AI Agent (ReAct)",
                  lesson: "Tư duy ReAct (Suy luận + Hành động): Agent tự lập kế hoạch nhiều bước, gọi công cụ và tự sửa lỗi khi kết quả thiếu.",
                  homework: "Xây dựng 1 ReAct Agent giải quyết câu hỏi cần kết hợp cả tài liệu RAG và truy vấn DB."
                },
                {
                  num: "Buổi 74",
                  title: "Hệ thống Đa tác tử (Multi-Agent LangGraph)",
                  lesson: "Sử dụng LangGraph điều phối nhiều Agent chuyên biệt (nghiên cứu, kiểm chứng, tổng hợp) phối hợp theo đồ thị trạng thái.",
                  homework: "Thiết kế quy trình 2–3 Agent phối hợp trên LangGraph và lưu lại sơ đồ luồng trạng thái."
                }
              ]
            },
            {
              label: "RAGAS, Local LLM & Stream",
              detail: "(Chống ảo giác RAGAS, Ollama/LoRA, SSE Streaming, Voice)",
              sessions: [
                {
                  num: "Buổi 75",
                  title: "Đánh giá RAGAS & Chống Ảo giác",
                  lesson: "Đo lường tự động độ trung thực & độ liên quan của RAG/Agent bằng RAGAS; thiết lập luật từ chối khi không có dữ liệu.",
                  homework: "Tạo bộ 15 câu hỏi kiểm chuẩn (golden dataset) và chấm điểm hệ thống RAG hiện tại."
                },
                {
                  num: "Buổi 76",
                  title: "Local LLM (Ollama) & Fine-tuning LoRA",
                  lesson: "Chạy mô hình mã nguồn mở bảo mật nội bộ không cần Internet bằng Ollama (Llama/Qwen) và nắm vững khái niệm LoRA/QLoRA.",
                  homework: "Thêm công tắc cấu hình cho phép chuyển đổi giữa Cloud LLM và Local Ollama."
                },
                {
                  num: "Buổi 77",
                  title: "Giao tiếp Thời gian thực (SSE Streaming)",
                  lesson: "Kỹ thuật Server-Sent Events (SSE) trên FastAPI đẩy câu trả lời AI từng chữ mượt mà lên giao diện Next.js như ChatGPT.",
                  homework: "Nâng cấp khung chat Next.js hỗ trợ streaming từng chữ kèm nút dừng tạo câu trả lời."
                },
                {
                  num: "Buổi 78",
                  title: "AI Đa phương thức (Multimodal)",
                  lesson: "Kết hợp Văn bản, Hình ảnh (Vision-Language Models) và Giọng nói (Speech-to-Text & Text-to-Speech).",
                  homework: "Bổ sung tính năng gửi ảnh hỏi đáp hoặc nhập câu hỏi bằng giọng nói vào Chatbot."
                }
              ]
            },
            {
              label: "MLOps & Tốt nghiệp",
              detail: "(Docker, Semantic Cache, Prompt Security, CI/CD & Cloud)",
              sessions: [
                {
                  num: "Buổi 79",
                  title: "Đóng gói Hệ thống với Docker",
                  lesson: "Viết Dockerfile và docker-compose (FastAPI + PostgreSQL/pgvector) giải quyết triệt để lỗi khác biệt môi trường.",
                  homework: "Chạy trọn bộ hệ thống bằng 1 lệnh docker compose up và kiểm tra kết nối."
                },
                {
                  num: "Buổi 80",
                  title: "Tối ưu Hiệu năng & Chi phí AI",
                  lesson: "Kỹ thuật Semantic Caching (lưu đệm câu hỏi trùng ngữ nghĩa), Background Tasks nạp tài liệu và bảng theo dõi Token.",
                  homework: "Đo thời gian phản hồi và chi phí token trước/sau khi bật Semantic Caching."
                },
                {
                  num: "Buổi 81",
                  title: "Dự án Tốt nghiệp (Phần 1 – Lõi AI)",
                  lesson: "Hoàn thiện trọn vẹn kiến trúc lõi AI (ML + CV/NLP + pgvector RAG + Multi-Agent) trên FastAPI.",
                  homework: "Rà soát log, xử lý các tình huống lỗi API và hoàn thiện bộ test backend."
                },
                {
                  num: "Buổi 82",
                  title: "Dự án Tốt nghiệp (Phần 2 – Giao diện AI)",
                  lesson: "Hoàn thiện giao diện tương tác AI trên Next.js + TypeScript (Upload tài liệu, Chat Streaming, hiển thị nguồn trích dẫn).",
                  homework: "Tinh chỉnh trải nghiệm người dùng trên cả máy tính và điện thoại."
                },
                {
                  num: "Buổi 83",
                  title: "Kiểm thử, Bảo mật & CI/CD GitHub",
                  lesson: "Kiểm thử toàn diện, phòng chống tấn công Prompt Injection, kiểm tra bảo mật API Keys và thiết lập GitHub Actions CI.",
                  homework: "Chạy bộ kiểm thử Prompt Injection & tự động hóa chạy test mỗi khi push lên GitHub."
                },
                {
                  num: "Buổi 84",
                  title: "Triển khai Cloud & Bảo vệ Portfolio",
                  lesson: "Deploy trọn bộ sản phẩm Fullstack AI lên Cloud, vẽ sơ đồ kiến trúc tổng thể và thuyết trình bảo vệ Portfolio cuối khóa.",
                  homework: "Hoàn thiện trang Portfolio cá nhân + video demo giới thiệu sản phẩm thực tế."
                }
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
              label: "Core Python",
              detail: "(Variables, If/Else, Loops, List/Tuple, Dict/JSON & assert checks)",
              sessions: [
                {
                  num: "Session 1",
                  title: "Python Kickoff, Variables & I/O",
                  lesson: "Quick VS Code & Python setup (keeping Day 1 light and fun without Git/venv overhead). Write the first working Python program using variables, primitive types (int, float, str, bool), and print/input.",
                  homework: "Build a short interactive Python script collecting project profile details and printing a clean summary."
                },
                {
                  num: "Session 2",
                  title: "Conditionals & Input Validation",
                  lesson: "Logical operators and if / elif / else branching. Build core input validation rules for the project.",
                  homework: "Add 5 edge-case validation rules (negative numbers, empty text, format checks) to the project script."
                },
                {
                  num: "Session 3",
                  title: "Loops & List Comprehensions",
                  lesson: "for/while loops, break/continue, and concise Pythonic List Comprehensions.",
                  homework: "Build an interactive loop menu that filters project records with List Comprehensions."
                },
                {
                  num: "Session 4",
                  title: "Lists, Tuples & First Checks (assert)",
                  lesson: "Adding, editing, deleting, sorting, and slicing Lists/Tuples; introduce lightweight automated checks using Python's built-in assert.",
                  homework: "Implement list sorting/filtering for project records backed by at least 5 assert checks."
                },
                {
                  num: "Session 5",
                  title: "Dictionaries, Sets & JSON Mindset",
                  lesson: "Nested Key-Value structures (the exact foundation for Web & AI JSON), Sets for deduplication, and assert checks for data logic.",
                  homework: "Design the nested Dictionary structure for the core project entity and verify missing-key behavior."
                }
              ]
            },
            {
              label: "Functions, Files, venv & pytest",
              detail: "(def, Type Hints, Lambda, JSON/CSV, venv/pip, pytest, Try/Except)",
              sessions: [
                {
                  num: "Session 6",
                  title: "Functions, Scope & Type Hints",
                  lesson: "Break logic into reusable functions, understand Scope, write clean Type Hints, and group assert checks into dedicated test functions.",
                  homework: "Refactor Sessions 1–5 code into cleanly typed functions backed by at least 8 tests."
                },
                {
                  num: "Session 7",
                  title: "Advanced Functions & Text Processing",
                  lesson: "*args, **kwargs, lambda, map/filter, and text normalization (case-insensitive search, trimming, formatting).",
                  homework: "Build a flexible text search/cleaning helper for the project with tests covering messy inputs."
                },
                {
                  num: "Session 8",
                  title: "JSON/CSV Files, venv/pip, pytest & Error Handling",
                  lesson: "Read/write JSON & CSV files with try/except/finally; create a virtual environment (venv), install pytest via pip, export requirements.txt, and finalize the first working CLI (v0.1).",
                  homework: "Move all tests into tests/ passing under pytest and polish the crash-safe CLI."
                }
              ]
            },
            {
              label: "OOP & Git/GitHub (from S9)",
              detail: "(Git/GitHub v0.1, Class, Object, Encapsulation, Inheritance, ABC)",
              sessions: [
                {
                  num: "Session 9",
                  title: "Git/GitHub (v0.1) & Intro to OOP",
                  lesson: "Initialize Git & GitHub (.gitignore, git init/add/commit/push) to safely snapshot Phase 1's working CLI as v0.1 before refactoring; then introduce OOP (Class, Object, __init__, self).",
                  homework: "Convert the main project entity from plain Dictionaries into a Class with 3 methods, run pytest, and commit/push to GitHub."
                },
                {
                  num: "Session 10",
                  title: "Attributes, Methods & Dunder Methods",
                  lesson: "Class vs Instance variables, domain methods, and clean display formatting (__str__, __repr__) while practicing clean per-session Git commits.",
                  homework: "Add Class-level counters/helpers, polish __str__ / __repr__, and push clean commits to GitHub."
                },
                {
                  num: "Session 11",
                  title: "Encapsulation & @property",
                  lesson: "Protecting internal attributes (Public/Private) and using @property getters/setters to enforce valid data.",
                  homework: "Add @property validation (e.g., positive prices, allowed statuses) with pytest ValueError checks and push to GitHub."
                },
                {
                  num: "Session 12",
                  title: "Inheritance & super()",
                  lesson: "Reusing code across parent-child classes, Method Overriding, and extending parent behavior with super().",
                  homework: "Create at least 2 specialized subclasses with unit tests verifying inherited behavior and push to GitHub."
                },
                {
                  num: "Session 13",
                  title: "Polymorphism & Abstraction (abc)",
                  lesson: "Polymorphism and clean contracts with Abstract Base Classes (abc) so storage backends can be swapped cleanly.",
                  homework: "Define an abstract StorageInterface so the app can switch from JSON to PostgreSQL without rewriting business logic."
                }
              ]
            },
            {
              label: "Refactor, Git Branch & Tests",
              detail: "(git branch/merge, clean Class architecture + pytest suite v0.2)",
              sessions: [
                {
                  num: "Session 14",
                  title: "OOP Refactor & Git Branch/Merge",
                  lesson: "Practice feature branching (git branch / merge) to organize the codebase into clean models/, services/, and tests/ folders and finalize OOP.",
                  homework: "Update README with a class overview diagram, ensure all pytest suites pass, and tag v0.2 on GitHub."
                }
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
                {
                  num: "Session 15",
                  title: "Database Design & Why PostgreSQL",
                  lesson: "RAM vs Disk persistence, SQL vs NoSQL trade-offs, and why PostgreSQL is ideal (transferable SQL + native pgvector for AI later).",
                  homework: "List every persistent data entity needed by the project and explain why relational tables fit each one."
                },
                {
                  num: "Session 16",
                  title: "Entity-Relationship Modeling (ERD)",
                  lesson: "Identify entities, Primary/Foreign Keys, and model 1-1, 1-N, and N-N relationships cleanly.",
                  homework: "Draw the project's full ERD (at least 3 linked tables) and commit it to the GitHub README."
                }
              ]
            },
            {
              label: "Core PostgreSQL",
              detail: "(CREATE, INSERT, SELECT, WHERE, UPDATE, GROUP BY)",
              sessions: [
                {
                  num: "Session 17",
                  title: "Core SQL in PostgreSQL",
                  lesson: "Set up PostgreSQL, CREATE TABLE, INSERT records, and query data with SELECT, WHERE, and ORDER BY.",
                  homework: "Write schema.sql for the project tables plus 10 practical SELECT/WHERE queries."
                },
                {
                  num: "Session 18",
                  title: "Updates, Constraints & Aggregates",
                  lesson: "Safe UPDATE/DELETE, NOT NULL & UNIQUE constraints, and summary analytics using GROUP BY, COUNT, SUM, AVG.",
                  homework: "Write 5 summary/analytics SQL queries (grouped by category/date) and verify constraint errors."
                }
              ]
            },
            {
              label: "JOINs & Indexing",
              detail: "(INNER JOIN, LEFT JOIN, Multi-table Queries & Indexes)",
              sessions: [
                {
                  num: "Session 19",
                  title: "Multi-Table JOINs & Indexing",
                  lesson: "Combine tables with INNER JOIN and LEFT JOIN; understand how Indexes speed up lookups and inspect basic EXPLAIN output.",
                  homework: "Write 5 multi-table JOIN queries for project reporting screens and add indexes to key search columns."
                }
              ]
            },
            {
              label: "Python ORM & DB Tests",
              detail: "(SQLAlchemy / SQLModel ORM + PostgreSQL integration tests)",
              sessions: [
                {
                  num: "Session 20",
                  title: "Connecting Python to PostgreSQL (ORM)",
                  lesson: "Map OOP Classes to PostgreSQL tables with SQLAlchemy / SQLModel ORM and write DB integration tests.",
                  homework: "Swap JSON storage for PostgreSQL ORM and get all automated CRUD database tests passing."
                }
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
              label: "JavaScript (5 S.) & Early Deploy",
              detail: "(Skip basic HTML/CSS → ES6+, Arrays, DOM, Async/Fetch, DevTools)",
              sessions: [
                {
                  num: "Session 21",
                  title: "Web Architecture, JS ES6+ & First Deploy",
                  lesson: "Skip basic HTML/CSS (already known). Cover HTTP/REST fundamentals, jump straight into Modern JavaScript (let/const, Arrow Functions, Destructuring, Spread/Rest) mapped from Python, and deploy the first live JS page online (GitHub Pages / Vercel).",
                  homework: "Build an interactive ES6+ JS script on the deployed page and share the live URL + GitHub commit."
                },
                {
                  num: "Session 22",
                  title: "JS Arrays, Objects & JS Unit Tests",
                  lesson: "Master map, filter, find, reduce, and nested JSON transformations in JavaScript; write small JS unit tests with node --test.",
                  homework: "Write a JS data module (filter, search, sort) backed by at least 5 passing JS unit tests."
                },
                {
                  num: "Session 23",
                  title: "DOM Manipulation, Events & State",
                  lesson: "Connect JavaScript to browser elements: click/input/submit events, dynamic list rendering, and clean client-side UI state.",
                  homework: "Add live search, category filtering, and interactive add/delete to the deployed webpage."
                },
                {
                  num: "Session 24",
                  title: "Async JS (Promises, async/await, fetch)",
                  lesson: "Asynchronous programming with Promises, async/await, try/catch, and fetch API calls with Loading, Empty, and Error states.",
                  homework: "Connect the live page to a real public API with clean Loading & Error recovery states and redeploy."
                },
                {
                  num: "Session 25",
                  title: "ES Modules, DevTools Debugging & JS Polish",
                  lesson: "Organize code cleanly with ES Modules (import/export), debug with Browser DevTools (Network tab, Breakpoints), and polish a solid vanilla JS mini-app before TypeScript.",
                  homework: "Refactor JS into clean ES Modules, inspect requests in the Network tab, and ship v0.3 live."
                }
              ]
            },
            {
              label: "Lean TypeScript",
              detail: "(Core Types & API Interfaces; advanced TS taught when needed)",
              sessions: [
                {
                  num: "Session 26",
                  title: "Lean TypeScript Fundamentals",
                  lesson: "Static Typing mindset, Type Inference, and lightweight tsconfig setup to catch bugs before runtime.",
                  homework: "Convert 2 JavaScript utility files from earlier sessions to TypeScript with zero compiler errors."
                },
                {
                  num: "Session 27",
                  title: "Interfaces & API Data Contracts",
                  lesson: "Define Frontend Interfaces & Type Aliases matching PostgreSQL & FastAPI payloads 100% (deferring advanced TS until needed).",
                  homework: "Create the project's types/ definitions covering User, Item, and AI response shapes."
                }
              ]
            },
            {
              label: "React Core (4 Sessions)",
              detail: "(Components, Props, State, useEffect, Interactive Forms)",
              sessions: [
                {
                  num: "Session 34",
                  title: "React & Next.js (App Router) Foundations",
                  lesson: "Initialize Next.js + TypeScript + Tailwind; thinking in reusable Components, JSX, and Server vs Client Components.",
                  homework: "Split the home page into 4 clean reusable React components (Header, Card, List, Footer)."
                },
                {
                  num: "Session 35",
                  title: "React Props & State (useState)",
                  lesson: "Type-safe Props, interactive State with useState, and unidirectional data flow across components.",
                  homework: "Build an interactive filter bar and item detail modal using Props and useState."
                },
                {
                  num: "Session 36",
                  title: "React Effects & FastAPI Integration",
                  lesson: "Fetch real data from FastAPI with useEffect, handling Loading, Empty, and Error UI states cleanly.",
                  homework: "Display live PostgreSQL records inside Next.js with a retry button on network errors."
                },
                {
                  num: "Session 37",
                  title: "React Forms, Validation & Live UI",
                  lesson: "Controlled inputs, client-side validation, calling POST/PUT/DELETE endpoints, and updating UI state immediately.",
                  homework: "Complete Create/Edit/Delete forms synced end-to-end with FastAPI."
                }
              ]
            },
            {
              label: "Next.js, Auth & Pro UI",
              detail: "(Auth Flow, Dynamic Routes, Practical TS, Shadcn/UI)",
              sessions: [
                {
                  num: "Session 38",
                  title: "Frontend Login & Protected Routes",
                  lesson: "Build Login/Register screens connected to JWT Backend, persist sessions safely, and guard private pages.",
                  homework: "Verify login/logout flows, protect dashboard routes, and update the live Vercel deployment."
                },
                {
                  num: "Session 39",
                  title: "Dynamic Routes, Responsive & Practical TS",
                  lesson: "Multi-page navigation (/items/[id]), mobile responsiveness, and introducing TS Generics/Unions where actually needed.",
                  homework: "Build the dynamic /items/[id] detail page and a reusable generic apiClient<T> helper."
                },
                {
                  num: "Session 40",
                  title: "Shadcn/UI & First AI Widget",
                  lesson: "Upgrade interface polish with Shadcn/UI components and wire up the Session 31 AI feature directly on the Web UI.",
                  homework: "Polish buttons, forms, and dialogs with Shadcn/UI and test the live AI widget end-to-end."
                }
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
                {
                  num: "Session 28",
                  title: "FastAPI Setup & API TestClient",
                  lesson: "Initialize a clean FastAPI server, Routing, Path/Query Params, Swagger UI, and automated API tests via TestClient.",
                  homework: "Build 3 GET/POST endpoints backed by 5 passing pytest TestClient checks."
                },
                {
                  num: "Session 29",
                  title: "Pydantic Data Validation",
                  lesson: "Validate request/response payloads strictly with Pydantic schemas (also the foundation for LLM Structured Outputs).",
                  homework: "Create Create/Update/Response schemas and write tests verifying 422 validation errors on bad input."
                }
              ]
            },
            {
              label: "PostgreSQL CRUD & First AI",
              detail: "(S31: First LLM Call + API Key Safety & Spending Limits)",
              sessions: [
                {
                  num: "Session 30",
                  title: "PostgreSQL CRUD APIs",
                  lesson: "Connect FastAPI routes to the Session 20 PostgreSQL ORM layer with complete tested Create, Read, Update, Delete endpoints.",
                  homework: "Add search/pagination query params and automated tests covering all 4 CRUD operations."
                },
                {
                  num: "Session 31",
                  title: "First AI Feature & API Key Safety",
                  lesson: "Build the first real LLM call (OpenAI/Gemini) via FastAPI. Teach .env secret hygiene, server-side-only keys, hard spending limits, and rate limiting right away.",
                  homework: "Ship 1 practical AI endpoint (e.g., auto-summary/description helper) with rate limiting and verify no secrets are committed to GitHub."
                }
              ]
            },
            {
              label: "Auth, RBAC & Early Cloud",
              detail: "(JWT Auth, RBAC, File Uploads & Early Backend Deploy)",
              sessions: [
                {
                  num: "Session 32",
                  title: "JWT Authentication & RBAC",
                  lesson: "Secure password hashing, Sign-up/Login with JWT tokens, and Role-Based Access Control (Admin/User).",
                  homework: "Protect write & AI endpoints with JWT and add tests confirming unauthenticated requests return 401."
                },
                {
                  num: "Session 33",
                  title: "CORS, File Uploads & Early Cloud Deploy",
                  lesson: "Configure CORS for Frontend, handle image/document uploads, and deploy FastAPI + PostgreSQL live to Cloud early.",
                  homework: "Verify the public Cloud Swagger UI and test live CRUD + AI requests against the deployed backend."
                }
              ]
            },
            {
              label: "E2E Test & Stage 1 Demo",
              detail: "(S42: Working Live Site + Deep Technical Walkthrough)",
              sessions: [
                {
                  num: "Session 41",
                  title: "End-to-End Testing & Security Check",
                  lesson: "Test the complete Next.js ↔ FastAPI ↔ PostgreSQL ↔ First AI flow, edge cases, env vars, and auth boundaries.",
                  homework: "Complete a QA checklist, fix all found bugs, and sketch a system architecture diagram for the walkthrough."
                },
                {
                  num: "Session 42",
                  title: "Stage 1 Goal: Live Site & Deep Walkthrough",
                  lesson: "Stage 1 milestone: demo the working live website and conduct a deep-dive technical explanation of how every layer (Frontend, API, PostgreSQL, Auth, AI) works.",
                  homework: "Publish a clean Stage 1 summary on GitHub with the live link and architecture notes before starting Stage 2."
                }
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
                {
                  num: "Session 43",
                  title: "Matrix Math with NumPy",
                  lesson: "Master ndarray, Broadcasting, Vectorization, and matrix/vector operations (the direct foundation for Embeddings).",
                  homework: "Implement vector similarity in pure NumPy and benchmark its speed against a Python loop."
                },
                {
                  num: "Session 44",
                  title: "Data Wrangling with Pandas",
                  lesson: "DataFrames, handling Missing Values, filtering, GroupBy aggregations, and merging tables.",
                  homework: "Clean a real dataset for the project's predictive feature and export a clean CSV."
                },
                {
                  num: "Session 45",
                  title: "EDA & Data Visualization",
                  lesson: "Exploratory Data Analysis, outlier inspection, and trend charts using Matplotlib & Seaborn.",
                  homework: "Build an EDA notebook with 4 clear charts and written takeaways from the data."
                },
                {
                  num: "Session 46",
                  title: "Visual Math for AI via Code",
                  lesson: "Code-first math intuition: Linear Algebra (Dot Product, Cosine Similarity), Probability, and Gradient Descent.",
                  homework: "Code a simple Gradient Descent loop in NumPy and plot the loss curve converging."
                }
              ]
            },
            {
              label: "Machine Learning",
              detail: "(Scikit-learn, XGBoost, K-Means, PCA, Joblib → Web)",
              sessions: [
                {
                  num: "Session 47",
                  title: "Machine Learning Mindset",
                  lesson: "Supervised vs Unsupervised learning, Train/Val/Test splits, and preventing Overfitting & Underfitting.",
                  homework: "Set up a leak-free Train/Val/Test split pipeline on the project dataset."
                },
                {
                  num: "Session 48",
                  title: "Linear Regression",
                  lesson: "Predict continuous values (e.g., price/revenue), MSE loss, and interpreting feature weights.",
                  homework: "Train a baseline regression model and log its RMSE and R² metrics."
                },
                {
                  num: "Session 49",
                  title: "Logistic Regression & Classification",
                  lesson: "Binary classification, Sigmoid probabilities, and Feature Scaling & Encoding.",
                  homework: "Build a preprocessing + classification pipeline and compare scores before/after scaling."
                },
                {
                  num: "Session 50",
                  title: "Decision Trees & Random Forest",
                  lesson: "Decision Trees, Bagging Ensemble Learning (Random Forest) in Scikit-learn, and Feature Importance.",
                  homework: "Train a Random Forest model and chart the top features driving predictions."
                },
                {
                  num: "Session 51",
                  title: "Gradient Boosting & XGBoost",
                  lesson: "State-of-the-art tabular modeling with XGBoost / LightGBM and hyperparameter tuning.",
                  homework: "Tune XGBoost hyperparameters and build a comparison table against earlier models."
                },
                {
                  num: "Session 52",
                  title: "Unsupervised Learning (K-Means & PCA)",
                  lesson: "Automatic segmentation with K-Means Clustering and dimensionality reduction visualization with PCA.",
                  homework: "Pick the optimal cluster count (Elbow Method) and describe each cluster in plain English."
                },
                {
                  num: "Session 53",
                  title: "Evaluation & Scikit-learn Pipelines",
                  lesson: "Confusion Matrix, Accuracy, Precision, Recall, F1-Score, Cross-Validation, and end-to-end Pipelines.",
                  homework: "Bundle preprocessing + best estimator into one reusable Scikit-learn Pipeline."
                },
                {
                  num: "Session 54",
                  title: "Shipping ML to the Live Web App",
                  lesson: "Export model (.joblib), build a tested FastAPI prediction endpoint, and render predictions on Next.js.",
                  homework: "Deploy the ML prediction feature to Cloud and verify live responses on the web app."
                }
              ]
            },
            {
              label: "PyTorch & Vision",
              detail: "(Neural Nets, CNN, ResNet, YOLOv8/v11)",
              sessions: [
                {
                  num: "Session 55",
                  title: "Artificial Neural Networks (MLP)",
                  lesson: "Perceptron, Multi-Layer Perceptron, activations (ReLU, Softmax), and Backpropagation intuition.",
                  homework: "Trace a small forward/backward pass in code and explain why non-linear activations matter."
                },
                {
                  num: "Session 56",
                  title: "Intro to PyTorch",
                  lesson: "PyTorch Tensors, CPU/GPU compute, Autograd automatic differentiation, and Dataset/DataLoader.",
                  homework: "Write a custom PyTorch Dataset and DataLoader ready for batch training."
                },
                {
                  num: "Session 57",
                  title: "PyTorch Training Loop",
                  lesson: "Standard training loop with nn.Module, Cross-Entropy loss, Adam optimizer, and saving best weights.",
                  homework: "Train a PyTorch model, plot Train/Val loss curves, and save the best checkpoint."
                },
                {
                  num: "Session 58",
                  title: "Computer Vision with CNN",
                  lesson: "Convolutional layers (Conv2d), Pooling, and real-world image classification.",
                  homework: "Train a CNN image classifier with basic Data Augmentation and evaluate accuracy."
                },
                {
                  num: "Session 59",
                  title: "Transfer Learning & YOLOv8/v11",
                  lesson: "Leverage pre-trained ResNet/EfficientNet backbones and run real-time object detection with YOLOv8/v11.",
                  homework: "Run YOLO detection on a custom set of sample images and output bounding-box JSON."
                }
              ]
            },
            {
              label: "NLP & Web Sync",
              detail: "(Transformers, Hugging Face, PhoBERT/RoBERTa → Web)",
              sessions: [
                {
                  num: "Session 60",
                  title: "NLP Foundations",
                  lesson: "Text preprocessing, Tokenization, and semantic Word Embeddings.",
                  homework: "Inspect tokenizer outputs on sample sentences and visualize vector similarity."
                },
                {
                  num: "Session 61",
                  title: "Transformer & Self-Attention",
                  lesson: "Understand the Self-Attention mechanism (core of GPT/Gemini/BERT) for contextual language understanding.",
                  homework: "Implement a minimal Self-Attention weight calculation in PyTorch."
                },
                {
                  num: "Session 62",
                  title: "Hugging Face Ecosystem",
                  lesson: "Use the transformers library to load open-source models and run fast inference.",
                  homework: "Test 2 Hugging Face pipelines (sentiment + summarization) and benchmark latency."
                },
                {
                  num: "Session 63",
                  title: "Fine-Tuning NLP Models",
                  lesson: "Fine-tune PhoBERT / RoBERTa for sentiment analysis or structured information extraction.",
                  homework: "Compare test-set accuracy before and after fine-tuning in a short experiment report."
                },
                {
                  num: "Session 64",
                  title: "Integrating CV & NLP into Web App",
                  lesson: "Ship live image YOLO detection and automated comment sentiment analysis into Next.js + FastAPI with tests.",
                  homework: "Deploy the CV/NLP update to Cloud and record a 1-minute walkthrough clip."
                }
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
                {
                  num: "Session 65",
                  title: "Deep LLM Internals & Multi-Provider API",
                  lesson: "Deep dive into Tokens, Context Windows, Temperature, Top-p, and abstracting OpenAI / Gemini / Claude calls cleanly.",
                  homework: "Benchmark output quality, latency, and token cost across 2 models on the same prompt."
                },
                {
                  num: "Session 66",
                  title: "Prompt Engineering & Structured Outputs",
                  lesson: "Few-shot, Chain-of-Thought (CoT), and enforcing strict Pydantic JSON Structured Outputs.",
                  homework: "Build 3 structured-output prompts backed by pytest schema validation tests."
                },
                {
                  num: "Session 67",
                  title: "Embeddings & PostgreSQL pgvector",
                  lesson: "Generate semantic text embeddings and enable pgvector right inside the existing PostgreSQL database from Stage 1.",
                  homework: "Add a vector column in PostgreSQL, insert 20 embedded passages, and run semantic similarity queries."
                },
                {
                  num: "Session 68",
                  title: "RAG Architecture (Part 1 – Ingestion)",
                  lesson: "Parse PDF, Word, and Web documents and apply smart Chunking Strategies that preserve context.",
                  homework: "Ingest a real PDF document into PostgreSQL pgvector with page metadata."
                },
                {
                  num: "Session 69",
                  title: "RAG Architecture (Part 2 – Hybrid & Citations)",
                  lesson: "Hybrid Search (SQL keyword + pgvector semantic), Re-ranking, and answers with exact source citations.",
                  homework: "Upgrade the Q&A endpoint to return document names and page citations for every answer."
                }
              ]
            },
            {
              label: "LangChain & AI Agents",
              detail: "(LCEL, PostgreSQL Memory, Tools, ReAct, LangGraph)",
              sessions: [
                {
                  num: "Session 70",
                  title: "AI Orchestration with LangChain",
                  lesson: "Compose clean LCEL Chains, manage reusable prompt templates, and structure modular AI pipelines.",
                  homework: "Refactor the RAG pipeline into clean, testable LCEL chains."
                },
                {
                  num: "Session 71",
                  title: "Persistent Chatbot Memory",
                  lesson: "Short-term chat history and long-term Summarization Memory stored directly in PostgreSQL.",
                  homework: "Add multi-thread conversations that reload cleanly from PostgreSQL after page refresh."
                },
                {
                  num: "Session 72",
                  title: "Function Calling & Tool Use",
                  lesson: "Let LLMs safely invoke Python functions, run read-only PostgreSQL lookups, or call external APIs.",
                  homework: "Build 2 reliable Tools for the assistant (e.g., DB lookup tool + calculation tool)."
                },
                {
                  num: "Session 73",
                  title: "Building AI Agents (ReAct)",
                  lesson: "ReAct reasoning loop (Reason + Act): Agents that plan multi-step actions, use tools, and self-correct.",
                  homework: "Build a ReAct Agent answering questions that combine RAG documents with live PostgreSQL data."
                },
                {
                  num: "Session 74",
                  title: "Multi-Agent Systems (LangGraph)",
                  lesson: "Coordinate specialized Agents (researcher, verifier, writer) using stateful graphs in LangGraph.",
                  homework: "Implement a 2–3 agent LangGraph workflow and document its state transitions."
                }
              ]
            },
            {
              label: "RAGAS, Local LLM & Stream",
              detail: "(Anti-Hallucination, Ollama/LoRA, SSE Streaming, Voice)",
              sessions: [
                {
                  num: "Session 75",
                  title: "RAGAS Evaluation & Anti-Hallucination",
                  lesson: "Measure faithfulness & answer relevance with RAGAS and add fallback rules when context is missing.",
                  homework: "Create a 15-question golden evaluation set and score the RAG pipeline."
                },
                {
                  num: "Session 76",
                  title: "Local LLMs (Ollama) & LoRA/QLoRA",
                  lesson: "Run private offline LLMs with Ollama (Llama/Qwen) and understand fine-tuning concepts (LoRA/QLoRA).",
                  homework: "Add an environment switch allowing the backend to toggle between Cloud LLM and local Ollama."
                },
                {
                  num: "Session 77",
                  title: "Real-Time Streaming (SSE)",
                  lesson: "Server-Sent Events (SSE) on FastAPI streaming tokens live to the Next.js chat interface like ChatGPT.",
                  homework: "Upgrade the Next.js chat UI with token-by-token streaming and a stop-generation button."
                },
                {
                  num: "Session 78",
                  title: "Multimodal AI (Vision & Voice)",
                  lesson: "Combine Text, Vision-Language Models (image Q&A), and Voice (Speech-to-Text & Text-to-Speech).",
                  homework: "Add image Q&A or voice input support directly into the web assistant."
                }
              ]
            },
            {
              label: "MLOps & Capstone",
              detail: "(Docker, Semantic Cache, Prompt Security, CI/CD & Cloud)",
              sessions: [
                {
                  num: "Session 79",
                  title: "Docker & docker-compose",
                  lesson: "Write Dockerfiles and docker-compose (FastAPI + PostgreSQL/pgvector) for reproducible environments.",
                  homework: "Boot the full stack locally with one `docker compose up` command and verify health checks."
                },
                {
                  num: "Session 80",
                  title: "AI Performance & Cost Optimization",
                  lesson: "Semantic Caching for repeated queries, async Background Tasks for ingestion, and a Token usage tracker.",
                  homework: "Benchmark latency and token spend before vs after enabling Semantic Caching."
                },
                {
                  num: "Session 81",
                  title: "Capstone Project (Part 1 – AI Core)",
                  lesson: "Finalize the complete backend AI architecture (ML + CV/NLP + pgvector RAG + Multi-Agent) on FastAPI.",
                  homework: "Audit logs, harden error handling, and confirm all backend test suites pass."
                },
                {
                  num: "Session 82",
                  title: "Capstone Project (Part 2 – AI UI)",
                  lesson: "Polish the Next.js + TypeScript AI experience (Document Upload, Streaming Chat, Source Citations).",
                  homework: "Complete mobile & desktop UX polish across every AI screen."
                },
                {
                  num: "Session 83",
                  title: "Security, Prompt Injection & GitHub CI",
                  lesson: "End-to-end testing, Prompt Injection defense, API key audit, and automated GitHub Actions CI.",
                  homework: "Run Prompt Injection test cases and enable automatic pytest checks on every GitHub push."
                },
                {
                  num: "Session 84",
                  title: "Cloud Deployment & Portfolio Defense",
                  lesson: "Deploy the complete Fullstack AI product to Cloud, draw the final architecture diagram, and present the capstone portfolio.",
                  homework: "Publish the final Portfolio page + live demo walkthrough video."
                }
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
