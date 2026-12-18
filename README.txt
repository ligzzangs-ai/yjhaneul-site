================================================================
영종도하늘정형외과 (하늘정형외과의원) — SEO/GEO 정적 홈페이지
배포 안내 README
================================================================

■ 폴더 구성
  - index.html                 : 메인 페이지 (진료안내·건강칼럼·오시는 길·진료시간)
  - running-knee-pain.html     : 건강칼럼 (러닝 후 무릎 통증 원인·증상·치료 총정리)
  - css/style.css              : 공통 스타일 (PC/모바일 반응형)
  - js/main.js                 : 모바일 메뉴, 읽기 진행률, 목차 강조 등
  - images/blog-knee-1-thumb.png   : 칼럼 대표 이미지
  - images/blog-knee-2-anatomy.png : 무릎 해부 일러스트
  - images/blog-knee-3-care.png    : 재활/스트레칭 이미지
  - images/og-image.jpg        : 소셜 공유(OpenGraph) 1200x630 이미지
  - images/favicon.svg         : 파비콘/로고 마크
  - images/clinic-logo.png     : 상단 헤더 공식 로고(하늘정형외과의원, 투명 PNG)
  - sitemap.xml                : 검색엔진 사이트맵 (이미지 포함)
  - robots.txt                 : 크롤링 허용 (GPTBot·OAI-SearchBot·Google-Extended 등 포함)
  - README.txt                 : 본 안내문

※ 모든 페이지는 외부 빌드 없이 정적 파일만으로 동작합니다.
   Pretendard 폰트는 jsDelivr CDN을 사용하며, 네트워크가 없어도 시스템 폰트로 표시됩니다.


================================================================
■ 3단계 배포 방법
================================================================

[1단계] 도메인(예시: yjhaneul.com)을 실제 도메인으로 교체
  - 이 사이트는 예시 도메인 https://yjhaneul.com 을 사용합니다.
  - 아래 파일에 모두 들어 있으니 실제 도메인으로 한 번에 변경하세요.
      · index.html              (canonical, og:url, og:image, twitter:image, JSON-LD)
      · running-knee-pain.html  (canonical, og:url, og:image, JSON-LD)
      · sitemap.xml             (loc, image:loc)
      · robots.txt              (Sitemap:)
  - 예) 리눅스/맥 터미널에서 이 폴더로 이동한 뒤
      grep -rl 'yjhaneul.com' .                 # 변경 대상 파일 확인
      sed -i 's/yjhaneul.com/실제도메인.com/g' index.html running-knee-pain.html sitemap.xml robots.txt
    (맥은 sed -i '' ... 사용)
  - 도메인은 https 기준입니다. http로 운영할 경우 canonical/JSON-LD의 https도 함께 맞춰 주세요.

[2단계] 무료 정적 호스팅에 폴더 업로드 (드래그 앤 드롭)
  - 방법 A · Cloudflare Pages (권장, 무료·HTTPS 자동·글로벌 CDN)
      1) dash.cloudflare.com 로그인 → Workers & Pages → Create → Pages
      2) "Upload assets" 선택 → 프로젝트 이름 입력 (예: yjhaneul)
      3) 이 yjhaneul-site 폴더를 통째로 드래그 앤 드롭 → Deploy
      4) Custom domains에서 보유 도메인 연결 (DNS 자동 설정)
  - 방법 B · Netlify Drop
      1) app.netlify.com/drop 접속
      2) 이 yjhaneul-site 폴더를 드래그 앤 드롭 → 즉시 배포
      3) Site settings → Domain management → 도메인 연결
  - 업로드 후 https://실제도메인/ 과 /running-knee-pain.html 이 열리는지 확인하세요.
  - 이후 수정 시에는 같은 폴더를 다시 업로드(또는 Git 연결 후 push)하면 됩니다.


[3단계] 검색엔진·AI 검색·구글 비즈니스 프로필 등록
  - Google Search Console (search.google.com/search-console)
      1) 속성 추가 → 도메인 또는 URL 접두어로 실제 도메인 등록 → 소유권 확인
      2) Sitemaps 메뉴 → 새 사이트맵 추가 → "sitemap.xml" 제출
      3) URL 검사 → https://실제도메인/ 및 https://실제도메인/running-knee-pain.html
         각각 "색인 생성 요청"
      4) SEO 보고서에서 MedicalClinic(메인), Article·FAQPage·BreadcrumbList(칼럼) 인식 확인
      5) Rich Results Test(https://search.google.com/test/rich-results)로 구조화 데이터 검증
  - 네이버 서치어드바이저 (searchadvisor.naver.com) 와 다음 검색등록(register.search.daum.net)에도
    같은 도메인·sitemap.xml을 등록하면 국내 검색 노출에 도움이 됩니다.
  - Google Business Profile (비즈니스 프로필)에 웹사이트 URL(https://실제도메인/)을 연결하고,
    진료시간을 아래 "공식 진료시간"과 동일하게 맞춰 주세요.
    (2026-12-18 기준 Google 지도에는 평일 09:00~21:00 / 토 09:00~13:00 / 일 휴무로 표시되어
     공식 홈페이지·심평원 공공데이터와 차이가 있습니다. 공식 홈페이지 기준으로 수정 권장.)
  - ChatGPT Search / Gemini 등 AI 검색은 robots.txt에서 주요 AI 크롤러를 허용해 두었습니다.
    색인 반영까지는 보통 며칠~수 주가 걸리며, Google Search Console의 색인 상태와
    서버 로그(크롤러 방문)로 확인할 수 있습니다.


================================================================
■ 병원 정보 (2026-12-18 확인 · 공개 출처 기준)
================================================================
  · 사이트/표기명        : 영종도하늘정형외과 (상호: 하늘정형외과의원)
  · 주소                 : 인천광역시 영종구 하늘중앙로 193, 조양타워 6층·7층 (중산동)
                           ※ 병원 공식 홈페이지에는 구 행정구역명 "인천 중구"로 표기되어 있으나,
                             공공데이터·지도 기준 현재 행정구역은 "인천광역시 영종구"입니다.
  · 대표전화             : 032-747-1321
  · 진료시간 (공식 홈페이지 기준, 2026년 개편)
      - 평일(월~금)      : 09:00 ~ 20:00  (점심 13:00 ~ 14:00)
      - 토요일           : 09:00 ~ 15:00  (점심시간 없음)
      - 일요일/공휴일    : 09:00 ~ 13:00  (점심시간 없음)
      - 대체공휴일       : 09:00 ~ 18:00
      - 접수 마감        : 진료 종료 30분 전 (공공데이터 기관 신고 기준)
  · 진료과목(심평원 신고): 정형외과, 신경외과, 마취통증의학과, 영상의학과, 재활의학과, 외과, 응급의학과
                           (전문의 7명: 정형외과 4, 마취통증의학과 2, 영상의학과 1 — 2026년 4분기 심평원 기준)
  · 운영 클리닉          : 척추, 관절, 통증, 영상, 스포츠재활 (병원 공식 홈페이지 진료과 소개)
  · 지도 링크            : 카카오맵 http://place.map.kakao.com/2000632441
                           Google 지도 https://maps.google.com/?cid=8996740806559196607
  · 좌표                 : 37.4903962, 126.5606431 (카카오맵 기준)
  · 우편번호             : 23303
  · 위치 안내            : 농협 하나로마트 맞은편 노브랜드버거 건물 (공식 홈페이지)

  [출처]
   - 하늘정형외과의원 공식 홈페이지 http://www.skycityos.com/
     · 진료시간 안내 이미지 http://www.skycityos.com/images/section4_img01.png
     · 대표전화 이미지       http://www.skycityos.com/images/section4_img02.png
     · 2026년도 진료시간 변경 공지 (2026-01-02) http://skycityos.com/htm/G04_3/43
     · 오시는 길 안내 (조양타워 6,7층 / 하나로마트 맞은편 노브랜드버거) http://www.skycityos.com/htm/G01_6
   - 카카오맵 장소정보 (하늘정형외과의원, place_id 2000632441)
   - Google 지도 장소정보 (하늘정형외과의원, CID 8996740806559196607)
   - 건강보험심사평가원·국립중앙의료원 공공데이터 기반 공개 병원정보 (진료과목, 전문의 수, 진료시간대)

■ 화면에 넣지 않았거나 확인이 필요한 항목
  - 개별 의료진 이름·약력: 공개 출처로 충분히 확인하지 않아 넣지 않았습니다(필요 시 병원 확인 후 추가).
  - 주차 안내: 공식 홈페이지에 명시된 내용이 없어 넣지 않았습니다.
  - 24시간 응급진료: 공식 공지(2026-01-02)에 "24시간 문 여는 의료기관 사업 종료"로 명시되어 있어
    사용하지 않았습니다. 야간 응급진료 문구를 추가하지 마세요.
  - 공휴일별 별도 시간표: 대체공휴일(09:00~18:00) 외에는 공식 안내가 없습니다.
  - 의료진별 진료시간·휴진일: 공개되지 않아 "방문 전 전화 확인" 안내로 대체했습니다.
  - 진료시간·휴진은 변경될 수 있으므로 변경 시 index.html / running-knee-pain.html의
    표시 텍스트와 JSON-LD(openingHoursSpecification)를 함께 수정하세요.


================================================================
■ 수정 시 참고
================================================================
  · 진료시간을 바꾸면 화면의 표(상단 바·진료시간 카드·오시는 길 표·푸터)와
    index.html의 JSON-LD openingHoursSpecification을 함께 수정해야 검색엔진 정보가 일치합니다.
  · 전화번호 변경 시 tel: 링크(032-747-1321 → +82 표기)를 모두 검색해 일괄 변경하세요.
  · 새 칼럼을 추가할 때는
      1) running-knee-pain.html을 복사해 내용·title·canonical·og:url·JSON-LD를 수정
      2) index.html 건강칼럼 섹션에 카드 추가
      3) sitemap.xml에 새 URL 추가
    순서로 진행하면 됩니다.
  · JSON-LD는 반드시 유효한 JSON이어야 합니다. 수정 후 다음 명령으로 확인하세요.
      python3 - <<'EOF'
      import re, json, glob
      for f in glob.glob('*.html'):
          h = open(f, encoding='utf-8').read()
          for i, b in enumerate(re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S)):
              json.loads(b)
              print(f, 'OK', i + 1)
      EOF
================================================================
