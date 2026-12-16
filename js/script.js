
/* =========================================
   1. Project 클래스
   개별 프로젝트의 정보와 상태를 관리
========================================= */

class Project {
    constructor(number, title, description, features, technologies) {
        // 필수 정보 검증
        if (!title || !title.trim()) {
            throw new Error("프로젝트 제목은 필수입니다.");
        }

        if (!description || !description.trim()) {
            throw new Error("프로젝트 설명은 필수입니다.");
        }

        if (!Array.isArray(features) || features.length === 0) {
            throw new Error("프로젝트 주요 기능이 필요합니다.");
        }

        if (!Array.isArray(technologies) || technologies.length === 0) {
            throw new Error("프로젝트 기술 스택이 필요합니다.");
        }

        // 객체의 상태
        this.number = number;
        this.title = title.trim();
        this.description = description.trim();

        // 외부에서 배열을 변경하지 못하도록 복사 후 동결
        this.features = Object.freeze([...features]);
        this.technologies = Object.freeze([...technologies]);

        Object.freeze(this);
    }

    // 프로젝트 상세 정보를 반환
    getDetails() {
        return {
            number: this.number,
            title: this.title,
            description: this.description,
            features: this.features,
            technologies: this.technologies
        };
    }
}


/* =========================================
   2. ProjectManager 클래스
   여러 프로젝트의 등록과 조회를 관리
========================================= */

class ProjectManager {
    // 프로젝트 목록은 외부에서 직접 접근할 수 없음
    #projects = [];

    // 프로젝트 등록
    addProject(project) {
        if (!(project instanceof Project)) {
            throw new Error("Project 객체만 등록할 수 있습니다.");
        }

        this.#projects.push(project);
    }

    // 전체 프로젝트 목록 반환
    getAllProjects() {
        return [...this.#projects];
    }

    // 인덱스를 이용해 특정 프로젝트 조회
    getProjectByIndex(index) {
        if (!Number.isInteger(index)) {
            return null;
        }

        return this.#projects[index] || null;
    }

    // 프로젝트 개수 반환
    getProjectCount() {
        return this.#projects.length;
    }

    // 프로젝트 제목 또는 기술 스택 검색
    searchProjects(keyword) {
        const query = keyword.trim().toLowerCase();

        if (!query) {
            return this.getAllProjects();
        }

        return this.#projects.filter(project => {
            return (
                project.title.toLowerCase().includes(query) ||
                project.description.toLowerCase().includes(query) ||
                project.technologies.some(technology =>
                    technology.toLowerCase().includes(query)
                )
            );
        });
    }
}


/* =========================================
   3. ProjectView 클래스
   프로젝트 정보를 화면에 표시하고
   상세 팝업을 제어
========================================= */

class ProjectView {
    constructor(projectManager) {
        this.projectManager = projectManager;

        // HTML 요소 가져오기
        this.modal = document.getElementById("project-modal");
        this.modalClose = document.getElementById("modal-close");

        this.modalNumber = document.getElementById("modal-number");
        this.modalTitle = document.getElementById("modal-title");
        this.modalDescription = document.getElementById("modal-description");

        this.modalFeatures = document.getElementById("modal-features");
        this.modalTags = document.getElementById("modal-tags");

        // 이벤트 연결
        this.bindEvents();
    }

    // 이벤트 등록
    bindEvents() {
        // 프로젝트 상세 버튼
        const detailButtons = document.querySelectorAll(".detail-button");

        detailButtons.forEach(button => {
            button.addEventListener("click", () => {
                const projectIndex = Number(button.dataset.project);

                const project =
                    this.projectManager.getProjectByIndex(projectIndex);

                if (!project) {
                    console.error("해당 프로젝트를 찾을 수 없습니다.");
                    return;
                }

                this.showProjectDetails(project);
            });
        });

        // X 버튼 클릭 시 팝업 닫기
        if (this.modalClose) {
            this.modalClose.addEventListener("click", () => {
                this.closeModal();
            });
        }

        // 팝업 바깥 영역 클릭 시 닫기
        if (this.modal) {
            this.modal.addEventListener("click", event => {
                if (event.target === this.modal) {
                    this.closeModal();
                }
            });
        }

        // ESC 키를 누르면 팝업 닫기
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                this.closeModal();
            }
        });
    }

    // 프로젝트 상세 정보 표시
    showProjectDetails(project) {
        if (!this.modal) {
            console.error("프로젝트 모달을 찾을 수 없습니다.");
            return;
        }

        // 프로젝트 정보 표시
        this.modalNumber.textContent = project.number;
        this.modalTitle.textContent = project.title;
        this.modalDescription.textContent = project.description;

        // 주요 기능 목록 초기화
        this.modalFeatures.innerHTML = "";

        project.features.forEach(feature => {
            const li = document.createElement("li");

            li.textContent = feature;
            this.modalFeatures.appendChild(li);
        });

        // 기술 태그 초기화
        this.modalTags.innerHTML = "";

        project.technologies.forEach(technology => {
            const span = document.createElement("span");

            span.textContent = technology;
            this.modalTags.appendChild(span);
        });

        // 팝업 열기
        this.modal.classList.add("active");
    }

    // 팝업 닫기
    closeModal() {
        if (this.modal) {
            this.modal.classList.remove("active");
        }
    }
}


/* =========================================
   4. 객체 생성 및 협력
   프로젝트 데이터 생성 후 관리 객체에 등록
========================================= */

function initializePortfolio() {

    // 프로젝트 관리 객체 생성
    const projectManager = new ProjectManager();

    // 프로젝트 객체 생성
    const project1 = new Project(
        "PROJECT 01",
        "SDL2 N-Clone",
        "C++와 SDL2를 활용하여 제작한 2D 액션 게임 프로젝트입니다. 플레이어의 이동과 전투 시스템, 다양한 적과 보스 등을 구현했습니다.",
        [
            "WASD를 이용한 캐릭터 이동",
            "무기를 활용한 전투 시스템",
            "다양한 적과 보스 구현",
            "체력 및 게임 진행 시스템"
        ],
        ["C++", "SDL2", "SDL_image", "SDL_mixer"]
    );

    const project2 = new Project(
        "PROJECT 02",
        "Smart Study Planner",
        "학습 일정 관리와 자동 학습 계획 생성을 지원하는 웹 애플리케이션입니다. 사용자의 학습 과목과 시간을 바탕으로 학습 계획을 관리합니다.",
        [
            "회원가입 및 로그인 기능",
            "학습 과목 관리",
            "학습 시간표 관리",
            "학습 기록 저장 및 관리"
        ],
        ["Python", "FastAPI", "SQLite", "Bootstrap"]
    );

    const project3 = new Project(
        "PROJECT 03",
        "Convenience Store DB",
        "편의점 상품, 판매 및 재고 관리를 위한 데이터베이스 설계 프로젝트입니다. 상품과 재고, 판매 정보를 효율적으로 관리하는 구조를 설계했습니다.",
        [
            "상품 정보 관리",
            "재고 및 유통기한 관리",
            "판매 내역 관리",
            "혼합 결제 데이터 관리"
        ],
        ["MySQL", "SQL", "MySQL Workbench"]
    );

    // ProjectManager에 프로젝트 등록
    projectManager.addProject(project1);
    projectManager.addProject(project2);
    projectManager.addProject(project3);

    // 화면 관리 객체 생성
    const projectView = new ProjectView(projectManager);

    console.log(
        `Hyunho's Portfolio Loaded! (${projectManager.getProjectCount()} projects)`
    );
}


// HTML 문서가 준비된 후 실행
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePortfolio);
} else {
    initializePortfolio();
}
