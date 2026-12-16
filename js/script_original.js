
// 프로젝트 데이터
const projects = [
    {
        number: "PROJECT 01",
        title: "SDL2 N-Clone",
        description:
            "C++와 SDL2를 활용하여 제작한 2D 액션 게임 프로젝트입니다. 플레이어의 이동과 전투 시스템, 다양한 적과 보스 등을 구현했습니다.",
        features: [
            "WASD를 이용한 캐릭터 이동",
            "무기를 활용한 전투 시스템",
            "다양한 적과 보스 구현",
            "체력 및 게임 진행 시스템"
        ],
        technologies: ["C++", "SDL2", "SDL_image", "SDL_mixer"]
    },
    {
        number: "PROJECT 02",
        title: "Smart Study Planner",
        description:
            "학습 일정 관리와 자동 학습 계획 생성을 지원하는 웹 애플리케이션입니다. 사용자의 학습 과목과 시간을 바탕으로 학습 계획을 관리합니다.",
        features: [
            "회원가입 및 로그인 기능",
            "학습 과목 관리",
            "학습 시간표 관리",
            "학습 기록 저장 및 관리"
        ],
        technologies: ["Python", "FastAPI", "SQLite", "Bootstrap"]
    },
    {
        number: "PROJECT 03",
        title: "Convenience Store DB",
        description:
            "편의점 상품, 판매 및 재고 관리를 위한 데이터베이스 설계 프로젝트입니다. 상품과 재고, 판매 정보를 효율적으로 관리하는 구조를 설계했습니다.",
        features: [
            "상품 정보 관리",
            "재고 및 유통기한 관리",
            "판매 내역 관리",
            "혼합 결제 데이터 관리"
        ],
        technologies: ["MySQL", "SQL", "MySQL Workbench"]
    }
];

// HTML 요소 가져오기
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

const modalNumber = document.getElementById("modal-number");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalFeatures = document.getElementById("modal-features");
const modalTags = document.getElementById("modal-tags");

// 프로젝트 카드 클릭 이벤트
const detailButtons = document.querySelectorAll(".detail-button");

detailButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const projectIndex = Number(button.dataset.project);
        const project = projects[projectIndex];

        if (!project) return;

        // 프로젝트 상세 정보 표시
        modalNumber.textContent = project.number;
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;

        // 주요 기능 목록 초기화 및 생성
        modalFeatures.innerHTML = "";

        project.features.forEach((feature) => {
            const li = document.createElement("li");
            li.textContent = feature;
            modalFeatures.appendChild(li);
        });

        // 기술 태그 초기화 및 생성
        modalTags.innerHTML = "";

        project.technologies.forEach((technology) => {
            const span = document.createElement("span");
            span.textContent = technology;
            modalTags.appendChild(span);
        });

        // 팝업 열기
        modal.classList.add("active");
    });
});

// 팝업 닫기 함수
function closeModal() {
    modal.classList.remove("active");
}

// X 버튼 클릭 시 닫기
modalClose.addEventListener("click", closeModal);

// 팝업 바깥 영역 클릭 시 닫기
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// ESC 키를 누르면 닫기
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});

console.log("Hyunho's Portfolio Loaded!");
