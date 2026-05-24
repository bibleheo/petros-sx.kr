# 발송 → 랜딩 → 홈페이지 플로우 가이드

PETROS SX KOREA 사이트는 **3-스텝 퍼널** 구조입니다.

```
[1] 아웃룩 대량메일       [2] 랜딩 페이지           [3] 메인 홈페이지
    email.html       →    landing.html        →    index.html
    (이메일 클라이언트)       (단일 목표: 견적 접수)        (전체 회사 소개)
```

## 각 단계의 목적

| 단계 | 파일 | 목적 | 길이 | 특징 |
|---|---|---|---|---|
| 메일 | `email.html` | 클릭 유도 | 1 스크롤 | 600px, table 기반, Outlook 호환 |
| 랜딩 | `landing.html` | 견적 폼 제출 | 짧음 | 폼이 first-fold, 산만한 요소 최소화 |
| 홈페이지 | `index.html` | 회사·제품 전반 신뢰 형성 | 길음 | 인터랙티브, 카탈로그 모달, KR/EN |

## 링크 연결

- **이메일 CTA** → 랜딩 (`https://petros-sx.kr/landing.html`)
- **랜딩 상단 nav** → 홈페이지 (`index.html`)
- **랜딩 하단 CTA** → "회사 자세히 보기" 버튼 → 홈페이지
- **랜딩 폼 제출** → 같은 페이지 내 confirmation (서버 연동 시 webhook 추가)

## 실제 배포 시 변경 필요한 URL

`email.html` 내 두 곳에 `https://petros-sx.kr/landing.html` 가 있습니다.  
실제 도메인이 정해지면 search-and-replace로 일괄 변경하세요. (VML 1곳 + 일반 a태그 1곳)

## 메일 발송 가이드 (Outlook)

1. `email.html` 을 텍스트 에디터로 열기
2. 전체 선택 → 복사
3. **Outlook → 새 메일 → "원본 HTML 편집" 모드 → 붙여넣기**
4. 또는 Outlook 365 / Exchange 의 **HTML 메일 발송 도구** 사용

대량 발송 시 SaaS 추천:
- 한국: **Stibee**, **Mailchimp Korea**, **Channel.io**
- 글로벌: SendGrid, Mailgun, Brevo

대량 발송 도구에는 그대로 `email.html` 의 내용을 HTML 소스로 입력하면 됩니다.

## 측정 권장 항목

| 단계 | 지표 | 도구 |
|---|---|---|
| 메일 | 오픈율, 클릭률 | 발송 SaaS 대시보드 |
| 랜딩 | 방문, 폼 도달, 폼 제출 | GA4 + UTM 파라미터 |
| 홈페이지 | 체류시간, 견적 폼 제출 | GA4 |

UTM 파라미터 예시 (이메일 CTA URL에 추가):
```
https://petros-sx.kr/landing.html?utm_source=email&utm_medium=outreach&utm_campaign=2026_q2_intro
```
