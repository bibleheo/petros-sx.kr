# PETROS SX KOREA — Website

한국이 검수한, 중국 정밀가공의 합리적 선택.
PETROS SX KOREA 핫러너 부품 공급사 디지털 자산 전체 (메일 → 랜딩 → 홈페이지 3-스텝 퍼널).

---

## 📂 구성

| 파일 | 용도 | 비고 |
|---|---|---|
| `index.html` | 메인 홈페이지 | React + JSX, 인터랙티브 |
| `landing.html` | 견적 접수 전용 랜딩 페이지 | 단일 HTML, 빠른 로딩 |
| `email.html` | Outlook 호환 대량메일 | 600px, table 기반 |
| `FUNNEL.md` | 3-스텝 퍼널 가이드 | 발송·측정 권장사항 |

---

## 🔄 퍼널 플로우

```
대량메일 (email.html) → 랜딩 (landing.html) → 홈페이지 (index.html)
       ↓                     ↓                       ↓
   오픈 / 클릭          폼 제출 (전환)         회사 · 제품 전체 탐색
```

---

## 🚀 GitHub Pages 배포

1. 모든 파일을 새 저장소의 루트에 업로드
2. **Settings → Pages → Source: `main` / `/ (root)` → Save**
3. 1~2분 후 사이트 URL이 발급됩니다
   - 홈페이지:&nbsp;&nbsp;`https://<username>.github.io/<repo-name>/`
   - 랜딩:&nbsp;&nbsp;`.../landing.html`
   - 이메일 프리뷰:&nbsp;&nbsp;`.../email.html` (참고용)

### 배포 후 필수 작업
**이메일의 CTA 링크를 실제 도메인으로 교체하세요.**
`email.html` 안의 두 곳:
```html
href="https://petros-sx.kr/landing.html"
```
→ 실제 배포 URL (예: `https://<username>.github.io/<repo-name>/landing.html`) 로 변경.

---

## 💻 로컬 프리뷰

빌드 도구 없이 정적 서버만 있으면 됩니다.

```bash
# Python
python3 -m http.server 8080

# Node
npx serve .
```

브라우저에서 `http://localhost:8080` 접속.

---

## ✏️ 콘텐츠 수정

### 홈페이지 (index.html)
모든 한국어/영어 카피·제품 사양은 **`i18n.js` 한 파일**에 있습니다.
회사 정보(주소·전화·이메일·사업자번호)는 `i18n.js` 내 `footer` 블록에서 수정 — KR/EN 동시 반영.

### 랜딩 (landing.html)
모든 문자열이 HTML 본문에 그대로 노출되어 있습니다. 텍스트 에디터에서 직접 수정 가능.

### 이메일 (email.html)
인라인 스타일이라 텍스트 에디터 수정 후 발송 도구에 그대로 붙여넣으면 됩니다.

---

## 🛠 기술 스택

- **HTML / CSS (vanilla)**
- **React 18 + JSX** — homepage only, browser-transpiled via Babel standalone (no build step)
- **Pretendard Variable** (KR) + **JetBrains Mono** — loaded from CDN

홈페이지는 빌드 단계가 없어서 `index.html`을 그대로 호스팅하면 됩니다.

---

## 📁 파일 구조

```
.
├── index.html          # 메인 홈페이지 (entry)
├── landing.html        # 랜딩 페이지 (standalone)
├── email.html          # Outlook 메일 (standalone)
├── styles.css          # 디자인 토큰 + 베이스 스타일 (홈페이지)
├── sections.css        # 섹션별 스타일 (홈페이지)
├── i18n.js             # KR / EN 콘텐츠 데이터 (홈페이지)
├── tweaks-panel.jsx    # 디자인 트윅 컨트롤
├── components-1.jsx    # Nav, Hero, Why, Products, modals
├── components-2.jsx    # Pricing, Process, Trust, Company
├── components-3.jsx    # Quote form, Footer
├── app.jsx             # 홈페이지 엔트리포인트
├── FUNNEL.md           # 퍼널 운영 가이드
└── README.md           # 본 문서
```

---

## 📧 메일 발송 (대량)

`email.html` 의 HTML 소스를 발송 SaaS에 그대로 입력하세요.

추천 도구:
- **한국**: Stibee, Mailchimp Korea, Channel.io
- **글로벌**: SendGrid, Mailgun, Brevo

UTM 파라미터 권장:
```
https://petros-sx.kr/landing.html?utm_source=email&utm_medium=outreach&utm_campaign=2026_q2
```

자세한 운영 가이드는 `FUNNEL.md` 참고.

---

## 📞 회사 정보

**PETROS SX KOREA** (페트로스 SX 코리아)
- HQ: 苏现精密科技有限公司 (Suxian Precision Tech Co., Ltd.)
- 위치: 中国 江苏省 苏州市

---

© 2026 PETROS SX KOREA. All rights reserved.
