# 객체지향 프로그래밍을 적용한 개인 포트폴리오 개선

## 1. 개선 개요

기존에 제작한 개인 포트폴리오 웹사이트의 JavaScript 코드를 객체지향 프로그래밍(OOP) 방식으로 개선하였다.

기존에는 프로젝트 정보를 일반 객체 배열에 저장하고, 프로젝트 조회 및 상세 모달 출력 기능을 하나의 JavaScript 코드에서 직접 처리하였다. 이로 인해 데이터 관리와 화면 출력의 책임이 명확하게 분리되지 않았다.

이를 개선하기 위해 `Project`, `ProjectManager`, `ProjectView` 세 가지 클래스를 설계하였다. 기존 HTML과 CSS의 디자인은 유지하면서 JavaScript 내부 구조를 개선하는 데 중점을 두었다.

## 2. 개선 전후 비교

| 구분 | 개선 전 | 개선 후 |
|---|---|---|
| 데이터 구조 | 일반 객체 배열 | Project 클래스 |
| 프로젝트 관리 | 배열에 직접 접근 | ProjectManager |
| 화면 출력 | 직접 DOM 조작 | ProjectView |
| 데이터 검증 | 별도 검증 없음 | 생성자에서 유효성 검사 |
| 데이터 보호 | 별도 보호 없음 | private 필드 및 Object.freeze() |
| 코드 구조 | 기능이 하나의 코드에 혼합 | 클래스별 책임 분리 |

기존에는 프로젝트 정보를 일반 객체 배열인 `projects`에 저장하고, 버튼 클릭 시 배열의 인덱스를 이용하여 데이터를 직접 가져왔다.

개선 후에는 프로젝트 데이터 생성, 프로젝트 관리, 화면 출력을 각각 클래스로 분리하여 객체별 책임을 명확하게 하였다.

## 3. 핵심 객체 및 설계 구조

### ① Project 클래스

프로젝트 하나의 데이터와 상태를 관리한다.

- 프로젝트 번호, 제목, 설명, 주요 기능, 기술 스택 저장
- 필수 데이터가 없으면 객체 생성 시 오류 발생
- Object.freeze()를 사용하여 객체와 배열의 변경 방지
- getDetails()를 통해 상세 정보 반환

### ② ProjectManager 클래스

여러 Project 객체를 등록하고 관리한다.

- addProject(): 프로젝트 등록
- getAllProjects(): 전체 프로젝트 조회
- getProjectByIndex(): 특정 프로젝트 조회
- getProjectCount(): 프로젝트 개수 확인
- searchProjects(): 프로젝트 제목, 설명, 기술 스택 검색

또한 `#projects`를 private 필드로 선언하여 외부에서 프로젝트 목록에 직접 접근하지 못하도록 하였다.

### ③ ProjectView 클래스

프로젝트 정보를 웹페이지에 표시하고 모달을 관리한다.

- 프로젝트 상세 버튼 이벤트 처리
- 프로젝트 상세 정보 및 기술 태그 표시
- 모달 열기 및 닫기
- X 버튼, 바깥 영역 클릭, ESC 키 이벤트 처리

### 객체 간 협력

1. Project 클래스로 프로젝트 객체 3개를 생성한다.
2. ProjectManager에 생성된 객체들을 등록한다.
3. ProjectView에 ProjectManager 객체를 전달한다.
4. 사용자가 상세 보기 버튼을 클릭하면 ProjectView가 ProjectManager에 프로젝트 정보를 요청한다.
5. 전달받은 정보를 이용해 상세 모달을 표시한다.

## 4. 주요 설계 결정

### 설계 결정 1. 프로젝트 관리 책임 분리

프로젝트 데이터의 등록과 조회 기능을 ProjectManager에 집중시켰다. 이를 통해 화면 출력 코드가 프로젝트 데이터에 직접 접근하지 않도록 하고, 데이터 관리와 화면 출력의 책임을 분리하였다.

### 설계 결정 2. 데이터 유효성 검사 및 보호

Project 생성자에서 제목, 설명, 주요 기능, 기술 스택의 필수 입력 여부를 검사하도록 하였다. 또한 ProjectManager의 프로젝트 목록을 private 필드로 선언하고 Object.freeze()를 활용하여 데이터의 무분별한 변경을 방지하였다.

## 5. 테스트 및 확인 결과

| 테스트 항목 | 확인 결과 |
|---|---|
| 프로젝트 객체 3개 등록 | 콘솔에 3 projects 출력 확인 |
| 프로젝트 상세 보기 | 프로젝트별 상세 정보 표시 확인 |
| 모달 닫기 | X 버튼, 바깥 영역 클릭, ESC 작동 확인 |
| 빈 프로젝트 제목 입력 | 필수 정보 오류 발생 확인 |
| 잘못된 인덱스 조회 | null 반환하도록 구현 |
| Project가 아닌 객체 등록 | 오류 발생하도록 구현 |

<img width="637" height="191" alt="image" src="https://github.com/user-attachments/assets/c7a88d10-23f0-4d72-973b-346790768c62" />
<img width="653" height="120" alt="image" src="https://github.com/user-attachments/assets/873bd0c0-41be-4bc2-b402-8fee814c8602" />
<img width="647" height="123" alt="image" src="https://github.com/user-attachments/assets/36a723fe-bb88-4af0-84ba-7c4845cd40e7" />



예상 결과: `프로젝트 제목은 필수입니다.` 오류가 발생하여 잘못된 데이터의 객체 생성을 차단한다.

## 6. 실행 방법 및 비교 자료

### 실행 방법

1. GitHub 저장소에서 프로젝트를 다운로드하거나 Clone한다.
2. Visual Studio Code에서 프로젝트 폴더를 연다.
3. `index.html`을 Live Server로 실행한다.
4. Projects 영역에서 View Details 버튼을 클릭하여 상세 정보 표시 기능을 확인한다.

별도의 페이지 생성 프로그램은 사용하지 않았으며, 기존 HTML과 CSS를 유지하고 JavaScript 파일을 개선하였다.

### 변경 전후 비교 자료

- 개선 전 코드: `script_original.js`
- 개선 후 코드: `script.js`

두 파일을 통해 기존 일반 객체 배열 방식과 객체지향 클래스 구조의 차이를 확인할 수 있다.

GitHub 저장소: [GitHub Repository 주소 입력]
