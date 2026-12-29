# 참 잘했어요 · 사이트 및 정책 페이지

`https://cheerup.walnutworks.app`에서 사용하는 소개·이용약관·개인정보 처리방침 정적 페이지입니다.

- `/about/`: 앱 소개
- `/terms/`: 서비스 이용약관
- `/privacy/`: 개인정보 처리방침
- `/site/`: 공통 CSS와 이미지 자산

빌드 도구나 외부 CDN 없이 순수 HTML/CSS만 사용합니다. PN61 Caddy가 `cheerup.walnutworks.app`의 `/about`, `/terms`, `/privacy`, `/site/*` 경로를 GitHub Pages(`https://baukok.github.io/cheerup-site/`)로 프록시합니다.

로컬 미리보기:

```sh
python3 -m http.server 4176 --bind 127.0.0.1
```
