# GSM 신규 홈페이지
1. 압축 해제 후 모든 파일을 신규 gsm-carwash 저장소 main에 업로드합니다. app 폴더 구조를 유지합니다.
2. Vercel 기존 프로젝트의 Git 연결을 새 저장소로 연결하고 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY 환경변수에 GSM Supabase 공개 키를 입력합니다. secret/service_role 금지.
3. Supabase Authentication에서 관리자 계정을 만들고 SQL Editor에서 실제 UUID로 insert into public.admin_users(user_id) values ('UUID'); 실행합니다.
4. 배포 후 /admin 로그인, 등록, 수정, 삭제, 공개 여부를 확인합니다.
5. 기존 시공 사진 원본을 public/images/project1.jpg, project2.jpg, project4.jpg에 복원하면 기존 DB 게시물과 연결됩니다.
현재 사진 등록은 URL 방식이며 직접 파일 업로드 및 세션 유지 기능은 미구현입니다. 빌드 및 실제 로그인 미검증. 운영 도메인 전환 전에 검증 필요.
