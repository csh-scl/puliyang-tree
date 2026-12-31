# 풀리양의 소원나무 개발 안내

[프로젝트 소개](README.md) · [공개 사이트](https://csh-scl.github.io/puliyang-tree/)

## 로컬 실행

HTML, CSS, JavaScript와 SVG로 만든 정적 사이트예요. 별도 빌드 없이 Python 3로 실행할 수 있어요.

```sh
git clone https://github.com/csh-scl/puliyang-tree.git
cd puliyang-tree
python3 -m http.server 8000 --bind 127.0.0.1
```

**데모 열기**　[덕담 완료](http://127.0.0.1:8000/?demo=cheer) · [황금 쿠키](http://127.0.0.1:8000/?demo=gold) · [쿠키 결과](http://127.0.0.1:8000/?demo=luck)

데모는 예시 데이터로만 동작하고 새로고침하면 초기화돼요. **테스트 종료**를 누르면 일반 화면으로 돌아가요.

> **일반 화면은 로컬에서도 기본적으로 공개 사이트와 같은 데이터베이스를 사용해요.** 글을 내 브라우저에만 저장하려면 로컬 사본의 [config.js](config.js)에서 `url`과 `key`를 모두 빈 문자열로 바꾼 뒤 [첫 화면](http://127.0.0.1:8000/)을 여세요.

## 배포와 데이터 저장

- **화면**　[index.html](index.html)에 화면과 동작이 들어 있어요. GitHub Pages는 `main` 브랜치의 루트를 배포해요. 링크 공유 미리보기에는 [og.png](og.png)를 사용해요.
- **공용 저장소**　새 Supabase 프로젝트의 SQL Editor에서 [setup.sql](setup.sql)을 한 번 실행하고 [config.js](config.js)에 프로젝트 URL과 공개용 키(`sb_publishable_…` 또는 `anon`)를 넣어요. `sb_secret_…`과 `service_role` 키는 공개 파일에 넣지 마세요.
- **예시 소원**　현재 공개 사이트의 1·2호 나무에는 풀리양이 미리 걸어 둔 소원이 있어요. 방문자 소원은 3호부터 시작하고, 화면 통계에는 두 종류가 모두 포함돼요. 새로 운영할 때 `seeds: false`로 설정하면 예시 소원을 제외할 수 있어요.
- **브라우저 저장소**　첫 선물 지급 여부, 남은 쿠키, 수집·착용 기록, 내가 남긴 덕담과 소원 삭제에 필요한 정보는 해당 브라우저에 보관해요. 같은 브라우저에서는 소원 하나에 한 번만 덕담을 남길 수 있어요. 사이트 데이터를 지우면 이 기록도 사라져요.

## 글 관리와 집계

- Supabase의 `wishes`에 방문자 소원, `cheers`에 방문자 덕담을 저장해요. 공개된 열만 직접 읽을 수 있고, 등록과 삭제는 `add_wish`, `add_cheer`, `remove_wish` 함수가 처리해요.
- 화면과 서버에서 글자 수, 전화번호·주민등록번호·이메일 형식, 일부 욕설을 검사해요. 서버는 전체 기준으로 1분에 소원 30개, 덕담 120개까지 받아요.
- 작성자는 소원을 쓴 브라우저에서 글을 지울 수 있어요. 만개한 나무에서는 글을 지워도 그 자리에 꽃이 남아요. 운영자가 글을 가리거나 덕담을 지울 때 쓸 SQL은 [setup.sql](setup.sql) 하단에 있어요.
- 방문자 소원만 집계하려면 `wishes`에서 `gone = false`인 행을 골라 `cat`별로 세세요. 문화 분야는 DB에 `web`으로 저장돼요. Table Editor에서 CSV로 내보낼 수 있어요.

## 그림과 문구 수정 위치

[index.html](index.html)에서 아래 이름을 검색하세요. 로컬 첫 화면의 **풀리양 상태 테스트**로 성장 단계를 2초 간격으로 확인할 수 있어요.

| 바꿀 내용 | 코드에서 찾을 이름 |
| --- | --- |
| 미리 걸어 둔 소원 | `SEEDS` |
| 한 그루에 걸 수 있는 소원 수 | `FULL` · [setup.sql](setup.sql)의 기준도 함께 변경 |
| 분야, 입력 예시, 추천 덕담 | `CATS`, `HINT`, `CHEERS` |
| 행운 문구와 아이템 | `CATS`, `GOLD`, `ITEMS` |
| 소원에 따른 성장과 덕담에 따른 꽃 장식 | `WISH_STEPS`, `FLOWER_STEPS` |
| 나무 색과 장식 | `tone`, `WIN`, `BLUSH`, `ORN` |
| 다행이의 등장 시점과 숨는 자리 | `pals`, `HIDE` |
| 공유용 소원 카드 | `makeCard` |
