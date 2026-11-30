# 은화 사주타로 홈페이지

인스타그램 [@eunhwa_by](https://instagram.com/eunhwa_by) 상담 안내 홈페이지입니다.

- 사이트 주소: https://taro.leputers.workers.dev
- 호스팅: Cloudflare (GitHub에 올리면 자동으로 사이트에 반영)

---

## 폴더 구조

```
├── README.md          ← 이 안내서
├── wrangler.jsonc     ← Cloudflare 설정 (건드리지 않아도 됨)
└── public/            ← 실제 홈페이지 파일
    ├── index.html     ← 홈페이지 내용(글자)
    ├── css/style.css  ← 디자인(색, 크기)
    └── js/main.js     ← 오늘의 카드 뽑기 기능
```

---

## 내용 고치는 방법 (설치 필요 없음)

GitHub 웹사이트에서 바로 고칠 수 있어요. 저장하면 1~2분 뒤 사이트에 자동 반영돼요.

1. GitHub 저장소 화면에서 고칠 파일을 눌러요. (예: `public/index.html`)
2. 오른쪽 위 **연필 아이콘(Edit this file)** 을 눌러요.
3. 글자를 고쳐요.
4. 오른쪽 위 **Commit changes...** → 다시 **Commit changes** 를 눌러요.
5. 1~2분 뒤 사이트를 새로고침해서 확인해요. (안 바뀌어 보이면 `Ctrl + Shift + R`)

> 꺾쇠괄호 `< >` 로 된 부분(태그)은 지우지 말고, 그 사이의 **글자만** 바꿔주세요.
> 예) `<p>여기 글자만 바꾸기</p>`

### 자주 고칠 곳

| 고치고 싶은 것 | 파일 | 찾을 글자 (Ctrl+F) |
|---|---|---|
| 상담사 소개 문구 | `public/index.html` | `[상담사 소개` |
| 상담 메뉴 이름·설명 | `public/index.html` | `menu-list` |
| 이용 안내 문구 | `public/index.html` | `guide-card` |
| 자주 묻는 질문 | `public/index.html` | `<details>` |
| 오늘의 카드 메시지 | `public/js/main.js` | `var DECK` |
| 인스타 아이디 | `public/index.html` | `eunhwa_by` (전부 바꾸기) |

### 사진 넣기 (상담사 사진)

1. 저장소에서 `public` 폴더로 들어가 **Add file → Upload files** 를 눌러요.
2. 사진 파일 이름을 `profile.jpg` 로 바꿔서 올리고 **Commit changes** 를 눌러요.
3. `public/index.html` 에서 `[상담사 사진 또는 이미지]` 를 찾아,
   그 위의 `<svg ...>...</svg>` 줄과 이 글자 줄을 지우고 아래 한 줄로 바꿔요.

   ```html
   <img src="profile.jpg" alt="상담사 사진">
   ```

---

## 처음 한 번만 하는 설정 (이미 되어 있다면 건너뛰기)

### 1. GitHub에 올리기

1. GitHub에서 **New repository** → 이름 입력(예: `eunhwa-homepage`) → Private 선택 → **Create repository**
2. 만들어진 화면에서 **uploading an existing file** 을 눌러요.
3. 이 폴더 안의 `README.md`, `wrangler.jsonc`, `public` 폴더를 통째로 끌어다 놓고 **Commit changes**

### 2. Cloudflare에 연결하기

1. Cloudflare 대시보드 → **Workers & Pages** → `taro` 선택
2. **Settings → Builds → Connect**
3. GitHub 계정 연결을 허용하고, 저장소와 `main` 브랜치 선택
4. 빌드 명령어(Build command)는 비워두고, 배포 명령어(Deploy command)는 기본값 `npx wrangler deploy` 그대로 저장
5. 이후 GitHub에 커밋할 때마다 자동 배포돼요.

> 배포가 실패하면 Cloudflare 프로젝트의 **Deployments(배포)** 탭에서 빌드 로그를 확인하세요.
> 가장 흔한 원인은 `wrangler.jsonc` 의 `name` 과 Cloudflare 프로젝트 이름이 다른 경우예요.

### 3. (선택) 내 도메인 연결

도메인을 구매했다면 Cloudflare `taro` 프로젝트 → **Settings → Domains & Routes → Add → Custom domain** 에서 연결해요.
도메인은 홈페이지 주인 명의로 구매하는 걸 권장해요.
