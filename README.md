<div align="center">
  <h1>🧠 VNT AI Skills</h1>
  <p><strong>Curated AI Coding Agent Skills, System Playbooks &amp; Zero-Dependency CLI Validator</strong></p>
  <p>
    <a href="https://github.com/truong2099/vnt-ai-skills"><img src="https://img.shields.io/badge/Skills-5_Production_Playbooks-6366f1?style=for-the-badge" alt="5 Skills" /></a>
    <img src="https://img.shields.io/badge/Node.js-18%2B_ESM-16a34a?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node 18+" />
    <img src="https://img.shields.io/badge/Dependencies-Zero-0ea5e9?style=for-the-badge" alt="Zero Deps" />
    <img src="https://img.shields.io/badge/License-MIT-0f172a?style=for-the-badge" alt="MIT License" />
  </p>
</div>

---

Bộ sưu tập **AI Agent Skills (`SKILL.md`)** chuẩn hóa dùng cho **Antigravity, Claude Code, Cursor, OpenAI Codex & DeepSeek Agents** — tổng hợp các quy trình thực chiến đã kiểm chứng khi xây dựng hệ sinh thái [VNT ECOSYSTEM](https://ngoctruong.cv/hub).

## ✨ Danh mục Skills

| Skill | Mô tả | Đối tượng áp dụng |
| :--- | :--- | :--- |
| [`vietnamese-ui-architect`](./skills/vietnamese-ui-architect/SKILL.md) | Kiến trúc giao diện web tiếng Việt chuẩn dấu, Dark/Light tokens, responsive mobile-first & hiệu ứng chỉ chạy trên máy tính có chuột | Frontend / UI-UX Agents |
| [`vps-nginx-deployer`](./skills/vps-nginx-deployer/SKILL.md) | Quy trình deploy an toàn trên VPS Linux (Ubuntu + Nginx + systemd): sao lưu trước khi ghi đè, kiểm tra cú pháp & khôi phục nhanh | DevOps / Full-Stack Agents |
| [`rest-api-integrator`](./skills/rest-api-integrator/SKILL.md) | Tích hợp REST API bền vững với `AbortController` timeout, retry theo exponential backoff, ký HMAC & xử lý lỗi có cấu trúc | Backend / Automation Agents |
| [`prompt-architect`](./skills/prompt-architect/SKILL.md) | Khung thiết kế System Prompt & Skill chuẩn xác: phân tách vai trò, ràng buộc cứng, ma trận biên & tiêu chí nghiệm thu | AI Engineers / Prompt Builders |
| [`browser-qa-verifier`](./skills/browser-qa-verifier/SKILL.md) | Quy trình kiểm thử giao diện trực tiếp trên trình duyệt: kiểm tra tràn ngang 390px, tương phản Sáng/Tối, 0 lỗi JS & cache-busting | QA / Verification Agents |

## 🚀 Cài đặt & Sử dụng nhanh

### 1. Clone kho lưu trữ
```bash
git clone https://github.com/truong2099/vnt-ai-skills.git
cd vnt-ai-skills
```

### 2. Liệt kê & Kiểm định toàn bộ Skill bằng CLI (không cần cài `npm install`)
```bash
# Xem danh sách toàn bộ skills hiện có
npm run list

# Hoặc xuất JSON để nạp vào pipeline tự động
node cli/list-skills.mjs --json

# Kiểm định cấu trúc YAML frontmatter & tiêu chuẩn tài liệu của từng SKILL.md
npm test
```

### 3. Tích hợp vào AI Coding Agent của bạn
- **Antigravity / Claude Code / Codex:** Sao chép thư mục con bên trong `skills/<skill-name>/` vào thư mục skills của workspace (ví dụ `.agents/skills/` hoặc `.claude/skills/`).
- **Cursor / Windsurf:** Gắn đường dẫn tệp `SKILL.md` vào rules hoặc `@mention` trực tiếp khi bắt đầu tác vụ.

## 📁 Cấu trúc thư mục

```text
vnt-ai-skills/
├── cli/
│   ├── list-skills.mjs       # CLI liệt kê skill (bảng đẹp hoặc --json)
│   └── validate-skills.mjs   # CLI kiểm định frontmatter & cấu trúc SKILL.md
├── skills/
│   ├── browser-qa-verifier/SKILL.md
│   ├── prompt-architect/SKILL.md
│   ├── rest-api-integrator/SKILL.md
│   ├── vietnamese-ui-architect/SKILL.md
│   └── vps-nginx-deployer/SKILL.md
├── package.json
├── LICENSE
└── README.md
```

## 👤 Tác giả

Được phát triển bởi **Vũ Ngọc Trường** — [ngoctruong.cv](https://ngoctruong.cv/) · [3D Hub](https://ngoctruong.cv/hub) · [@truong2099](https://github.com/truong2099).

Phát hành theo giấy phép **MIT License**.
