// ===== 루틴 데이터: 성별(남/여) x 목표모드(벌크업/균형/감량) = 6가지 세트 =====
// 2026-12 전면 재검토: 허리 부담 최소화(벤트오버 로우·RDL 제거, 헥스바는 2회 남기고 종료),
// 가슴·어깨 측면·등을 주 2회로 분산, 이두/삼두 볼륨 균형, 러닝은 기본 루틴에서 빼고 필요할 때 추가
// 장비 제약: 시티드 로우·레그 컬 머신·하단 도르래(케이블 낮은 위치) 없음
// Day1 상체A(Push), Day2 하체(허벅지 앞)+가슴·어깨·이두, Day3 상체B(Pull), Day4 하체(엉덩이·허벅지 뒤)+등·어깨
const ROUTINES_MALE = {
  balance: {
    1: {
      name: "상체 A (Push: 가슴+어깨+삼두)",
      exercises: [
        { name: "바벨 벤치프레스", target: "4세트 x 8~10회" },
        { name: "덤벨 인클라인 프레스", target: "3세트 x 10~12회" },
        { name: "머신/덤벨 플라이", target: "3세트 x 10~12회" },
        { name: "덤벨 숄더 프레스", target: "4세트 x 8~10회" },
        { name: "케이블 푸시다운", target: "3세트 x 12~15회" },
        { name: "덤벨 오버헤드 익스텐션", target: "3세트 x 10~12회" },
        { name: "케이블 크런치", target: "3세트 x 15~20회" }
      ]
    },
    2: {
      name: "상체+하체 A (허벅지 앞 + 가슴·어깨·이두)",
      exercises: [
        { name: "레그프레스", target: "4세트 x 12~15회" },
        { name: "덤벨 불가리안 스플릿 스쿼트", target: "3세트 x 10회 (좌우)" },
        { name: "레그 익스텐션", target: "3세트 x 15회" },
        { name: "카프레이즈", target: "3세트 x 15~20회" },
        { name: "덤벨 클로즈그립 프레스", target: "3세트 x 10~12회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 12~15회" },
        { name: "덤벨 컨센트레이션 컬", target: "3세트 x 12회" }
      ]
    },
    3: {
      name: "상체 B (Pull: 등+이두)",
      exercises: [
        { name: "랫풀다운", target: "4세트 x 8~10회" },
        { name: "덤벨 원암 로우", target: "3세트 x 10회 (좌우)" },
        { name: "체스트 서포티드 덤벨 로우", target: "3세트 x 10~12회" },
        { name: "페이스풀", target: "3세트 x 15회" },
        { name: "바벨 컬", target: "3세트 x 10~12회" },
        { name: "덤벨 해머컬", target: "3세트 x 10~12회" },
        { name: "케이블 크런치", target: "3세트 x 15~20회" }
      ]
    },
    4: {
      name: "상체+하체 B (허벅지 뒤·엉덩이 + 등·어깨)",
      exercises: [
        { name: "헥스바 데드리프트", target: "4세트 x 8~10회 (2회 남기고 종료)" },
        { name: "덤벨 런지", target: "3세트 x 10회 (좌우)" },
        { name: "카프레이즈", target: "3세트 x 15~20회" },
        { name: "랫풀다운", target: "3세트 x 10~12회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 12~15회" },
        { name: "리어 델트 플라이", target: "3세트 x 12~15회" },
        { name: "케이블 크런치", target: "3세트 x 15~20회" }
      ]
    }
  },
  bulk: {
    1: {
      name: "상체 A (Push: 가슴+어깨+삼두)",
      exercises: [
        { name: "바벨 벤치프레스", target: "5세트 x 4~6회" },
        { name: "덤벨 인클라인 프레스", target: "3세트 x 6~8회" },
        { name: "머신/덤벨 플라이", target: "3세트 x 8~10회" },
        { name: "덤벨 숄더 프레스", target: "5세트 x 6~8회" },
        { name: "케이블 푸시다운", target: "3세트 x 8~10회" },
        { name: "덤벨 오버헤드 익스텐션", target: "3세트 x 8~10회" },
        { name: "케이블 크런치", target: "3세트 x 12~15회" }
      ]
    },
    2: {
      name: "상체+하체 A (허벅지 앞 + 가슴·어깨·이두)",
      exercises: [
        { name: "레그프레스", target: "5세트 x 6~8회" },
        { name: "덤벨 불가리안 스플릿 스쿼트", target: "4세트 x 8회 (좌우)" },
        { name: "레그 익스텐션", target: "3세트 x 10~12회" },
        { name: "카프레이즈", target: "3세트 x 12~15회" },
        { name: "덤벨 클로즈그립 프레스", target: "3세트 x 8~10회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 10~12회" },
        { name: "덤벨 컨센트레이션 컬", target: "3세트 x 10회" }
      ]
    },
    3: {
      name: "상체 B (Pull: 등+이두)",
      exercises: [
        { name: "랫풀다운", target: "5세트 x 6~8회" },
        { name: "덤벨 원암 로우", target: "4세트 x 8회 (좌우)" },
        { name: "체스트 서포티드 덤벨 로우", target: "3세트 x 8~10회" },
        { name: "페이스풀", target: "3세트 x 12~15회" },
        { name: "바벨 컬", target: "3세트 x 8~10회" },
        { name: "덤벨 해머컬", target: "3세트 x 8~10회" },
        { name: "케이블 크런치", target: "3세트 x 12~15회" }
      ]
    },
    4: {
      name: "상체+하체 B (허벅지 뒤·엉덩이 + 등·어깨)",
      exercises: [
        { name: "헥스바 데드리프트", target: "4세트 x 5~6회 (2회 남기고 종료)" },
        { name: "덤벨 런지", target: "3세트 x 8회 (좌우)" },
        { name: "카프레이즈", target: "4세트 x 12~15회" },
        { name: "랫풀다운", target: "3세트 x 8~10회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 10~12회" },
        { name: "리어 델트 플라이", target: "3세트 x 10~12회" },
        { name: "케이블 크런치", target: "3세트 x 12~15회" }
      ]
    }
  },
  cut: {
    1: {
      name: "상체 A (Push: 가슴+어깨+삼두)",
      exercises: [
        { name: "바벨 벤치프레스", target: "3세트 x 12~15회" },
        { name: "덤벨 인클라인 프레스", target: "3세트 x 15회" },
        { name: "머신/덤벨 플라이", target: "3세트 x 15회" },
        { name: "덤벨 숄더 프레스", target: "3세트 x 12~15회" },
        { name: "케이블 푸시다운", target: "3세트 x 15~20회" },
        { name: "덤벨 오버헤드 익스텐션", target: "3세트 x 15~20회" },
        { name: "케이블 크런치", target: "3세트 x 20회" }
      ]
    },
    2: {
      name: "상체+하체 A (허벅지 앞 + 가슴·어깨·이두)",
      exercises: [
        { name: "레그프레스", target: "3세트 x 15~20회" },
        { name: "덤벨 불가리안 스플릿 스쿼트", target: "3세트 x 12회 (좌우)" },
        { name: "레그 익스텐션", target: "3세트 x 20회" },
        { name: "카프레이즈", target: "2세트 x 20회" },
        { name: "덤벨 클로즈그립 프레스", target: "3세트 x 12~15회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 15~20회" },
        { name: "덤벨 컨센트레이션 컬", target: "3세트 x 15회" }
      ]
    },
    3: {
      name: "상체 B (Pull: 등+이두)",
      exercises: [
        { name: "랫풀다운", target: "3세트 x 12~15회" },
        { name: "덤벨 원암 로우", target: "3세트 x 12회 (좌우)" },
        { name: "체스트 서포티드 덤벨 로우", target: "3세트 x 12~15회" },
        { name: "페이스풀", target: "3세트 x 20회" },
        { name: "바벨 컬", target: "3세트 x 15회" },
        { name: "덤벨 해머컬", target: "3세트 x 15~20회" },
        { name: "케이블 크런치", target: "3세트 x 20회" }
      ]
    },
    4: {
      name: "상체+하체 B (허벅지 뒤·엉덩이 + 등·어깨)",
      exercises: [
        { name: "헥스바 데드리프트", target: "3세트 x 12~15회 (2회 남기고 종료)" },
        { name: "덤벨 런지", target: "3세트 x 12회 (좌우)" },
        { name: "카프레이즈", target: "3세트 x 20회" },
        { name: "랫풀다운", target: "3세트 x 12~15회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 15~20회" },
        { name: "리어 델트 플라이", target: "3세트 x 15~20회" },
        { name: "케이블 크런치", target: "3세트 x 20회" }
      ]
    }
  }
};

// 여성용: 엉덩이 자극은 Day2·Day4 힙 쓰러스트로 주 2회 (하단 도르래 없음 → 케이블 킥백 제외)
const ROUTINES_FEMALE = {
  balance: {
    1: {
      name: "상체 A (Push: 가슴+어깨+삼두)",
      exercises: [
        { name: "바벨 벤치프레스", target: "3세트 x 10~12회" },
        { name: "덤벨 인클라인 프레스", target: "3세트 x 12회" },
        { name: "머신/덤벨 플라이", target: "3세트 x 12~15회" },
        { name: "덤벨 숄더 프레스", target: "3세트 x 10~12회" },
        { name: "케이블 푸시다운", target: "3세트 x 12~15회" },
        { name: "케이블 크런치", target: "3세트 x 15~20회" }
      ]
    },
    2: {
      name: "상체+하체 A (허벅지 앞·엉덩이 + 가슴·이두)",
      exercises: [
        { name: "레그프레스", target: "4세트 x 12~15회" },
        { name: "힙 쓰러스트", target: "3세트 x 12~15회" },
        { name: "덤벨 불가리안 스플릿 스쿼트", target: "3세트 x 10회 (좌우)" },
        { name: "레그 익스텐션", target: "3세트 x 15회" },
        { name: "카프레이즈", target: "2세트 x 15~20회" },
        { name: "덤벨 클로즈그립 프레스", target: "3세트 x 12~15회" },
        { name: "덤벨 컨센트레이션 컬", target: "3세트 x 12회" }
      ]
    },
    3: {
      name: "상체 B (Pull: 등+이두)",
      exercises: [
        { name: "랫풀다운", target: "3세트 x 10~12회" },
        { name: "덤벨 원암 로우", target: "3세트 x 10회 (좌우)" },
        { name: "체스트 서포티드 덤벨 로우", target: "3세트 x 12회" },
        { name: "페이스풀", target: "3세트 x 15회" },
        { name: "바벨 컬", target: "3세트 x 12회" },
        { name: "덤벨 해머컬", target: "3세트 x 12~15회" },
        { name: "케이블 크런치", target: "3세트 x 15~20회" }
      ]
    },
    4: {
      name: "상체+하체 B (엉덩이·허벅지 뒤 + 등·어깨)",
      exercises: [
        { name: "힙 쓰러스트", target: "4세트 x 10~12회" },
        { name: "헥스바 데드리프트", target: "3세트 x 10~12회 (2회 남기고 종료)" },
        { name: "덤벨 런지", target: "3세트 x 10회 (좌우)" },
        { name: "카프레이즈", target: "3세트 x 15~20회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 12~15회" },
        { name: "리어 델트 플라이", target: "3세트 x 12~15회" }
      ]
    }
  },
  bulk: {
    1: {
      name: "상체 A (Push: 가슴+어깨+삼두)",
      exercises: [
        { name: "바벨 벤치프레스", target: "4세트 x 8~10회" },
        { name: "덤벨 인클라인 프레스", target: "3세트 x 8~10회" },
        { name: "머신/덤벨 플라이", target: "3세트 x 10~12회" },
        { name: "덤벨 숄더 프레스", target: "4세트 x 8~10회" },
        { name: "케이블 푸시다운", target: "3세트 x 10~12회" },
        { name: "케이블 크런치", target: "3세트 x 12~15회" }
      ]
    },
    2: {
      name: "상체+하체 A (허벅지 앞·엉덩이 + 가슴·이두)",
      exercises: [
        { name: "레그프레스", target: "5세트 x 8~10회" },
        { name: "힙 쓰러스트", target: "3세트 x 10~12회" },
        { name: "덤벨 불가리안 스플릿 스쿼트", target: "4세트 x 8회 (좌우)" },
        { name: "레그 익스텐션", target: "3세트 x 12회" },
        { name: "카프레이즈", target: "3세트 x 12~15회" },
        { name: "덤벨 클로즈그립 프레스", target: "3세트 x 10~12회" },
        { name: "덤벨 컨센트레이션 컬", target: "3세트 x 10회" }
      ]
    },
    3: {
      name: "상체 B (Pull: 등+이두)",
      exercises: [
        { name: "랫풀다운", target: "4세트 x 8~10회" },
        { name: "덤벨 원암 로우", target: "3세트 x 8회 (좌우)" },
        { name: "체스트 서포티드 덤벨 로우", target: "4세트 x 8~10회" },
        { name: "페이스풀", target: "3세트 x 15회" },
        { name: "바벨 컬", target: "3세트 x 10회" },
        { name: "덤벨 해머컬", target: "3세트 x 10~12회" },
        { name: "케이블 크런치", target: "3세트 x 12~15회" }
      ]
    },
    4: {
      name: "상체+하체 B (엉덩이·허벅지 뒤 + 등·어깨)",
      exercises: [
        { name: "힙 쓰러스트", target: "5세트 x 6~8회" },
        { name: "헥스바 데드리프트", target: "4세트 x 8~10회 (2회 남기고 종료)" },
        { name: "덤벨 런지", target: "3세트 x 8회 (좌우)" },
        { name: "카프레이즈", target: "4세트 x 12~15회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 12~15회" },
        { name: "리어 델트 플라이", target: "3세트 x 10~12회" }
      ]
    }
  },
  cut: {
    1: {
      name: "상체 A (Push: 가슴+어깨+삼두)",
      exercises: [
        { name: "바벨 벤치프레스", target: "3세트 x 12~15회" },
        { name: "덤벨 인클라인 프레스", target: "3세트 x 15~20회" },
        { name: "머신/덤벨 플라이", target: "3세트 x 15~20회" },
        { name: "덤벨 숄더 프레스", target: "3세트 x 12~15회" },
        { name: "케이블 푸시다운", target: "3세트 x 15~20회" },
        { name: "케이블 크런치", target: "3세트 x 20회" }
      ]
    },
    2: {
      name: "상체+하체 A (허벅지 앞·엉덩이 + 가슴·이두)",
      exercises: [
        { name: "레그프레스", target: "3세트 x 15~20회" },
        { name: "힙 쓰러스트", target: "3세트 x 15회" },
        { name: "덤벨 불가리안 스플릿 스쿼트", target: "3세트 x 12회 (좌우)" },
        { name: "레그 익스텐션", target: "3세트 x 20회" },
        { name: "카프레이즈", target: "2세트 x 20회" },
        { name: "덤벨 클로즈그립 프레스", target: "3세트 x 15~20회" },
        { name: "덤벨 컨센트레이션 컬", target: "3세트 x 15회" }
      ]
    },
    3: {
      name: "상체 B (Pull: 등+이두)",
      exercises: [
        { name: "랫풀다운", target: "3세트 x 12~15회" },
        { name: "덤벨 원암 로우", target: "3세트 x 12회 (좌우)" },
        { name: "체스트 서포티드 덤벨 로우", target: "3세트 x 15회" },
        { name: "페이스풀", target: "3세트 x 20회" },
        { name: "바벨 컬", target: "3세트 x 15회" },
        { name: "덤벨 해머컬", target: "3세트 x 15~20회" },
        { name: "케이블 크런치", target: "3세트 x 20회" }
      ]
    },
    4: {
      name: "상체+하체 B (엉덩이·허벅지 뒤 + 등·어깨)",
      exercises: [
        { name: "힙 쓰러스트", target: "3세트 x 15회" },
        { name: "헥스바 데드리프트", target: "3세트 x 12~15회 (2회 남기고 종료)" },
        { name: "덤벨 런지", target: "3세트 x 12회 (좌우)" },
        { name: "카프레이즈", target: "3세트 x 20회" },
        { name: "사이드 레터럴 레이즈", target: "4세트 x 15~20회" },
        { name: "리어 델트 플라이", target: "3세트 x 15~20회" }
      ]
    }
  }
};
const ROUTINE_SETS = { male: ROUTINES_MALE, female: ROUTINES_FEMALE };

const STORAGE_KEY = "monster-project-logs";
const BASEWEIGHT_KEY = "monster-project-baseweights";

// ===== 날짜 키 생성 (로컬 시간 기준 — toISOString()은 UTC라 자정~오전9시 기록이 전날로 밀리는 버그가 있어 이걸 사용) =====
function getLocalDateKey(date) {
  const d = date || new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getLocalYearMonth(date) {
  return getLocalDateKey(date).slice(0, 7);
}

// ===== 시작 기준 무게 (183cm/80kg 복귀 중급자 기준, 첫 실행시 1회만 채워짐) =====
const DEFAULT_BASE_WEIGHTS_MALE = {
  // Day 1 — 가슴/삼두
  "바벨 벤치프레스": 40,
  "덤벨 인클라인 프레스": 16,
  "머신/덤벨 플라이": 12,
  "케이블 푸시다운": 20,
  "덤벨 오버헤드 익스텐션": 10,
  "덤벨 클로즈그립 프레스": 14,
  // Day 2 — 등/이두
  "랫풀다운": 40,
  "바벨 벤트오버 로우": 40,
  "덤벨 원암 로우": 16,
  "체스트 서포티드 덤벨 로우": 12,
  "바벨 컬": 20,
  "덤벨 해머컬": 10,
  "덤벨 컨센트레이션 컬": 8,
  "스컬크러셔": 15,
  // Day 3 — 하체
  "헥스바 데드리프트": 40,
  "레그프레스": 60,
  "루마니안 데드리프트": 40,
  "덤벨 불가리안 스플릿 스쿼트": 10,
  "케틀벨 고블릿 스쿼트": 16,
  "덤벨 런지": 10,
  "레그 익스텐션": 20,
  "카프레이즈": 40,
  "힙 쓰러스트": 60,
  // Day 4 — 어깨/팔
  "덤벨 숄더 프레스": 12,
  "사이드 레터럴 레이즈": 6,
  "리어 델트 플라이": 6,
  "페이스풀": 15,
  "덤벨 컬 21s": 8,
  // 코어
  "케이블 크런치": 25
};

const DEFAULT_BASE_WEIGHTS_FEMALE = {
  // Day 1 — 가슴/삼두
  "바벨 벤치프레스": 20,
  "덤벨 인클라인 프레스": 8,
  "머신/덤벨 플라이": 6,
  "케이블 푸시다운": 10,
  "덤벨 오버헤드 익스텐션": 5,
  "덤벨 클로즈그립 프레스": 7,
  // Day 2 — 등/이두
  "랫풀다운": 25,
  "바벨 벤트오버 로우": 20,
  "덤벨 원암 로우": 8,
  "체스트 서포티드 덤벨 로우": 6,
  "바벨 컬": 10,
  "덤벨 해머컬": 5,
  "덤벨 컨센트레이션 컬": 4,
  "스컬크러셔": 8,
  // Day 3 — 하체/힙
  "헥스바 데드리프트": 30,
  "레그프레스": 45,
  "루마니안 데드리프트": 25,
  "덤벨 불가리안 스플릿 스쿼트": 6,
  "케틀벨 고블릿 스쿼트": 10,
  "덤벨 런지": 5,
  "레그 익스텐션": 14,
  "카프레이즈": 30,
  "힙 쓰러스트": 30,
  // Day 4 — 어깨/팔
  "덤벨 숄더 프레스": 6,
  "사이드 레터럴 레이즈": 3,
  "리어 델트 플라이": 3,
  "페이스풀": 8,
  "덤벨 컬 21s": 4,
  // 코어
  "케이블 크런치": 15
};

const PROFILE_KEY = "monster-project-profile";

// ===== BMI 7단계 x 운동량 3단계 칭호 시스템 =====
const BMI_TIERS = [
  { max: 18,
    base: { title: "스켈레톤", emoji: "💀" },
    mid: { title: "좀비파이터", emoji: "🧟" },
    high: { title: "본마스터", emoji: "☠️" } },
  { max: 19.5,
    base: { title: "육수용 멸치", emoji: "🐟" },
    mid: { title: "건멸치", emoji: "🍤" },
    high: { title: "멸치들의 왕", emoji: "🐋" } },
  { max: 21,
    base: { title: "홀쭉이", emoji: "🥢" },
    mid: { title: "젓가락전사", emoji: "🤺" },
    high: { title: "황금젓가락킹", emoji: "👑" } },
  { max: 23,
    base: { title: "정상인", emoji: "⚖️" },
    mid: { title: "밸런스마스터", emoji: "🧘" },
    high: { title: "밸런스갓", emoji: "🔱" } },
  { max: 25,
    base: { title: "통통이", emoji: "🍚" },
    mid: { title: "묵직맨", emoji: "💪" },
    high: { title: "든든국밥킹", emoji: "🍲" } },
  { max: 27,
    base: { title: "돼지", emoji: "🐖" },
    mid: { title: "돼지전사", emoji: "🐗" },
    high: { title: "아이언보어", emoji: "🦾" } },
  { max: Infinity,
    base: { title: "뚱돼지", emoji: "🐷" },
    mid: { title: "운동한돼지", emoji: "🏋️" },
    high: { title: "운동많이한 돼지", emoji: "🏆" } }
];

function getBMITier(bmi) {
  return BMI_TIERS.find(t => bmi < t.max) || BMI_TIERS[BMI_TIERS.length - 1];
}

function getWorkoutLevel(count) {
  if (count >= 16) return "high";
  if (count >= 8) return "mid";
  return "base";
}

function getMonthlyWorkoutCount() {
  const logs = getLogs();
  const ym = getLocalYearMonth();
  return Object.keys(logs).filter(k => k.startsWith(ym) && logs[k].day !== "rest").length;
}

function getProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveProfileData(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

// ===== 이스터에그 (특정 이름 최초 입력시 1회 문구) =====
const EASTER_EGG_SEEN_KEY = "monster-project-easteregg-seen";
const EASTER_EGGS = {
  "임주호": "🐟 스켈레톤의 후손, 멸치들의 왕, 백골부대에서 개꿀빤 사람 임주호 환영합니다.",
  "하진석": "🐷 돼지들의 왕, 뭘 믿고 맨날 살찌는지 모르겠는 사람, 원딜 잡고 딜꼴찌하는 하진석 환영합니다.",
  "김병주": "🕵️ 아동복지관의 비밀 에이전트, 결혼 전에 살뺀다 해놓고 하나도 안뺀 김병주 환영합니다."
};

function checkEasterEgg(name) {
  if (!name || !EASTER_EGGS[name]) return;

  let seen = {};
  try {
    seen = JSON.parse(localStorage.getItem(EASTER_EGG_SEEN_KEY)) || {};
  } catch (e) {
    seen = {};
  }

  if (seen[name]) return;

  seen[name] = true;
  localStorage.setItem(EASTER_EGG_SEEN_KEY, JSON.stringify(seen));

  setTimeout(() => alert(EASTER_EGGS[name]), 200);
}

// ===== 운동 검색용 마스터 리스트 =====
const MASTER_EXERCISES = [
  { category: "가슴", name: "바벨 벤치프레스", note: "가슴 전체, 가장 기본이 되는 대운동" },
  { category: "가슴", name: "덤벨 인클라인 프레스", note: "상부 가슴 집중" },
  { category: "가슴", name: "덤벨 디클라인 프레스", note: "하부 가슴 집중" },
  { category: "가슴", name: "머신 체스트 프레스", note: "안정적인 자세, 초보자 친화적" },
  { category: "가슴", name: "머신 플라이", note: "가슴 고립, 스트레치 자극" },
  { category: "가슴", name: "덤벨 플라이", note: "가슴 고립, 스트레치 자극" },
  { category: "가슴", name: "케이블 크로스오버", note: "가슴 안쪽(내측) 모아주는 느낌" },
  { category: "가슴", name: "딥스", note: "가슴 하부+삼두 복합 자극" },
  { category: "가슴", name: "덤벨 클로즈그립 프레스", note: "가슴+삼두 동시 자극" },
  { category: "등", name: "랫풀다운", note: "등 넓이(광배근), 초보자 친화적" },
  { category: "등", name: "바벨 벤트오버 로우", note: "등 두께, 숙인 자세를 허리로 버텨 허리 부담 큼" },
  { category: "등", name: "덤벨 원암 로우", note: "좌우 따로, 벤치 지지라 허리 부담 적음" },
  { category: "등", name: "체스트 서포티드 덤벨 로우", note: "인클라인 벤치에 엎드려 당김, 허리 부담 거의 없음" },
  { category: "등", name: "케이블 시티드 로우", note: "등 두께, 허리 고정된 채 당김" },
  { category: "등", name: "풀업", note: "등 넓이, 체중 이용 고난도" },
  { category: "등", name: "티바 로우", note: "등 두께 집중" },
  { category: "어깨", name: "덤벨 숄더 프레스", note: "어깨 전체, 기본 대운동" },
  { category: "어깨", name: "바벨 밀리터리 프레스", note: "어깨 전체, 고중량 가능" },
  { category: "어깨", name: "사이드 레터럴 레이즈", note: "어깨 옆(측면) 라인 넓히기" },
  { category: "어깨", name: "프론트 레이즈", note: "어깨 앞(전면) 집중" },
  { category: "어깨", name: "리어 델트 플라이", note: "어깨 뒤(후면), 자세 교정에도 도움" },
  { category: "어깨", name: "페이스풀", note: "어깨 뒤+회전근개, 자세 보강" },
  { category: "팔", name: "바벨 컬", note: "이두 전체, 기본 컬 동작" },
  { category: "팔", name: "덤벨 컬", note: "이두 전체, 좌우 따로 조절 가능" },
  { category: "팔", name: "덤벨 해머컬", note: "이두+전완, 손목 중립 그립" },
  { category: "팔", name: "덤벨 컨센트레이션 컬", note: "이두 고립, 앉아서 집중 자극" },
  { category: "팔", name: "덤벨 컬 21s", note: "이두 마무리용, 펌프감 극대화" },
  { category: "팔", name: "케이블 푸시다운", note: "삼두 고립, 팔 두께 만들기 좋음" },
  { category: "팔", name: "덤벨 오버헤드 익스텐션", note: "삼두 장두(안쪽) 집중, 팔 두께에 중요" },
  { category: "팔", name: "스컬크러셔", note: "삼두 전체, 고중량 가능" },
  { category: "하체", name: "헥스바 데드리프트", note: "하체+등 복합, 허리 부담 적은 데드리프트" },
  { category: "하체", name: "바벨 데드리프트", note: "하체+등 복합, 후면사슬 전체" },
  { category: "하체", name: "레그프레스", note: "허벅지 앞(대퇴사두) 집중, 안전한 대운동" },
  { category: "하체", name: "바벨 스쿼트", note: "하체 전체, 기본 대운동" },
  { category: "하체", name: "덤벨 불가리안 스플릿 스쿼트", note: "허벅지+엉덩이, 좌우 따로" },
  { category: "하체", name: "덤벨 런지", note: "허벅지+엉덩이, 좌우 따로" },
  { category: "하체", name: "케틀벨 고블릿 스쿼트", note: "허벅지 앞 집중, 자세 배우기 좋음" },
  { category: "하체", name: "레그 익스텐션", note: "허벅지 앞(대퇴사두) 고립" },
  { category: "하체", name: "카프레이즈", note: "종아리 집중" },
  { category: "하체", name: "루마니안 데드리프트", note: "햄스트링+엉덩이, 스트레치 자극" },
  { category: "하체", name: "힙 쓰러스트", note: "엉덩이(둔근) 집중, 힙업에 효과적" },
  { category: "코어", name: "플랭크", note: "복근 전체+코어 안정성, 등척성 운동" },
  { category: "코어", name: "행잉 레그레이즈", note: "하복부 집중, 철봉 필요" },
  { category: "코어", name: "케이블 크런치", note: "복근 전체, 서서/무릎꿇고 가능해 공간 적게 씀" },
  { category: "코어", name: "케틀벨 러시안 트위스트", note: "복근 옆(옆구리) 회전근 자극" },
  { category: "유산소", name: "스텝밀", note: "하체+심폐, 계단 오르기 형태" },
  { category: "유산소", name: "러닝", note: "심폐지구력, 시간+거리 입력하면 페이스·속도 자동 계산" },
  { category: "유산소", name: "트레드밀", note: "심폐지구력, 시간+거리 입력하면 페이스·속도 자동 계산" },
  { category: "유산소", name: "사이클", note: "하체 부담 적은 심폐 운동, 시간+거리 입력하면 페이스·속도 자동 계산" }
];

// ===== 맨몸 운동 루틴 =====
const BODYWEIGHT_ROUTINES = {
  1: {
    name: "가슴 + 삼두 (맨몸)",
    exercises: [
      { name: "푸시업", target: "4세트 x 15~20회" },
      { name: "와이드 푸시업", target: "3세트 x 12~15회" },
      { name: "다이아몬드 푸시업", target: "3세트 x 10~12회" },
      { name: "디클라인 푸시업", target: "3세트 x 10~12회" },
      { name: "벤치 딥스", target: "3세트 x 12~15회" },
      { name: "플랭크", target: "3세트 x 45~60초" }
    ]
  },
  2: {
    name: "등 + 이두 (맨몸)",
    exercises: [
      { name: "풀업", target: "4세트 x 최대" },
      { name: "친업", target: "3세트 x 최대" },
      { name: "인버티드 로우", target: "4세트 x 10~12회" },
      { name: "슈퍼맨", target: "3세트 x 15회" },
      { name: "타올 컬", target: "3세트 x 15회" },
      { name: "도어프레임 로우", target: "3세트 x 12회" }
    ]
  },
  3: {
    name: "하체 (맨몸)",
    exercises: [
      { name: "맨몸 스쿼트", target: "4세트 x 20회" },
      { name: "런지", target: "3세트 x 15회 (좌우)" },
      { name: "불가리안 스플릿 스쿼트", target: "3세트 x 12회 (좌우)" },
      { name: "점프 스쿼트", target: "3세트 x 15회" },
      { name: "글루트 브릿지", target: "3세트 x 20회" },
      { name: "카프레이즈", target: "4세트 x 25회" }
    ]
  },
  4: {
    name: "어깨 + 이두 (맨몸)",
    exercises: [
      { name: "파이크 푸시업", target: "4세트 x 10~12회" },
      { name: "플랭크 숄더탭", target: "3세트 x 20회" },
      { name: "친업 (이두 집중)", target: "3세트 x 최대" },
      { name: "파이크 홀드", target: "3세트 x 30초" },
      { name: "밴드/타올 컬", target: "3세트 x 15회" }
    ]
  }
};

const BODYWEIGHT_MASTER_EXERCISES = [
  { category: "가슴", name: "푸시업", note: "가슴 전체, 기본 맨몸 운동" },
  { category: "가슴", name: "와이드 푸시업", note: "가슴 바깥쪽 넓게 자극" },
  { category: "가슴", name: "다이아몬드 푸시업", note: "가슴 안쪽+삼두 집중" },
  { category: "가슴", name: "디클라인 푸시업", note: "상부 가슴, 발을 높게 두고 진행" },
  { category: "가슴", name: "인클라인 푸시업", note: "하부 가슴, 손을 높게 두고 진행 (난이도 낮음)" },
  { category: "가슴", name: "벤치 딥스", note: "가슴 하부+삼두, 의자/벤치 필요" },
  { category: "등", name: "풀업", note: "등 넓이, 철봉 필요 (고난도)" },
  { category: "등", name: "친업", note: "등+이두, 철봉 필요 (풀업보다 쉬움)" },
  { category: "등", name: "인버티드 로우", note: "등 두께, 낮은 봉/테이블 필요" },
  { category: "등", name: "슈퍼맨", note: "등 하부+척추기립근, 바닥에 엎드려 진행" },
  { category: "등", name: "도어프레임 로우", note: "등 두께, 문틀 이용 (기구 없이 가능)" },
  { category: "어깨", name: "파이크 푸시업", note: "어깨 전체, 엉덩이 들고 진행" },
  { category: "어깨", name: "핸드스탠드 푸시업", note: "어깨 전체, 물구나무 자세 (고난도)" },
  { category: "어깨", name: "플랭크 숄더탭", note: "어깨+코어 안정성" },
  { category: "어깨", name: "파이크 홀드", note: "어깨 등척성 버티기" },
  { category: "팔", name: "딥스", note: "삼두+가슴 하부, 의자/봉 필요" },
  { category: "팔", name: "클로즈그립 푸시업", note: "삼두 집중, 손 간격 좁게" },
  { category: "팔", name: "타올 컬", note: "이두, 수건으로 저항 만들어 진행" },
  { category: "팔", name: "밴드 컬", note: "이두, 저항밴드 필요" },
  { category: "하체", name: "맨몸 스쿼트", note: "하체 전체, 기본 동작" },
  { category: "하체", name: "런지", note: "허벅지+엉덩이, 좌우 따로" },
  { category: "하체", name: "불가리안 스플릿 스쿼트", note: "허벅지+엉덩이, 뒷발 올리고 진행" },
  { category: "하체", name: "점프 스쿼트", note: "하체 폭발력+심폐" },
  { category: "하체", name: "피스톨 스쿼트", note: "한 다리 스쿼트 (고난도, 균형감 필요)" },
  { category: "하체", name: "글루트 브릿지", note: "엉덩이 집중, 바닥에 누워 진행" },
  { category: "하체", name: "카프레이즈", note: "종아리 집중" },
  { category: "코어", name: "플랭크", note: "복근+코어 안정성, 등척성 운동" },
  { category: "코어", name: "사이드 플랭크", note: "옆구리(복사근) 집중" },
  { category: "코어", name: "레그레이즈", note: "하복부 집중" },
  { category: "코어", name: "마운틴 클라이머", note: "복근+심폐, 동적인 코어 운동" },
  { category: "코어", name: "V업", note: "복근 전체, 상하체 동시에 접는 동작" },
  { category: "유산소", name: "버피", note: "전신+심폐, 고강도" },
  { category: "유산소", name: "제자리 뛰기", note: "심폐지구력, 기구 없이 어디서나" }
];

// ===== 거리 기반 유산소 운동 (시간+거리 입력 → 페이스/속도 자동 계산) =====
const CARDIO_DISTANCE_EXERCISES = ["러닝", "트레드밀", "사이클"];

function isCardioDistanceExercise(name) {
  return CARDIO_DISTANCE_EXERCISES.includes(name);
}

function formatPace(durationMin, distanceKm) {
  if (!distanceKm || distanceKm <= 0 || !durationMin || durationMin <= 0) return "-";
  const paceMinPerKm = durationMin / distanceKm;
  const min = Math.floor(paceMinPerKm);
  const sec = Math.round((paceMinPerKm - min) * 60);
  return `${min}'${String(sec).padStart(2, "0")}"/km`;
}

function formatSpeed(durationMin, distanceKm) {
  if (!durationMin || durationMin <= 0 || !distanceKm || distanceKm <= 0) return "-";
  const speedKmh = distanceKm / (durationMin / 60);
  return `${speedKmh.toFixed(1)}km/h`;
}

function getGender() {
  const p = getProfile();
  return (p && p.gender) || "male";
}

function getGoalMode() {
  const p = getProfile();
  return (p && p.goalMode) || "balance";
}

// ===== 모드에 따라 루틴/마스터리스트 선택 =====
function getRoutines() {
  if (currentMode === "bodyweight") return BODYWEIGHT_ROUTINES;
  return ROUTINE_SETS[getGender()][getGoalMode()];
}

function getMasterList() {
  return currentMode === "bodyweight" ? BODYWEIGHT_MASTER_EXERCISES : MASTER_EXERCISES;
}

let currentDay = 1;
let currentMode = "gym";
let currentType = "gym";
let currentExercises = [];
let editingDateKey = null;
let openExerciseIndex = null;
let heroActive = false;
let workoutStartTime = null;
let heroIndex = 0;
let timerIntervalId = null;
let restEndTime = null;
let restIntervalId = null;

// ===== 진행 중 세션 영속화 (앱 리로드에도 세션 유지) =====
const SESSION_KEY = "monster-project-active-session";

function persistActiveSession() {
  if (!heroActive) return;
  const snapshot = {
    startTime: workoutStartTime,
    heroIndex: heroIndex,
    day: currentDay,
    mode: currentMode,
    exercises: currentExercises
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(snapshot));
}

function clearActiveSession() {
  localStorage.removeItem(SESSION_KEY);
}

function restoreActiveSession() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (e) {
    saved = null;
  }
  if (!saved || !saved.startTime || !Array.isArray(saved.exercises)) return false;

  currentDay = saved.day || 1;
  currentMode = saved.mode || "gym";
  currentType = currentMode;
  currentExercises = saved.exercises;
  heroIndex = saved.heroIndex || 0;
  workoutStartTime = saved.startTime;
  heroActive = true;

  document.querySelectorAll(".type-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.type === currentType);
  });
  document.querySelectorAll(".day-tab").forEach(btn => {
    btn.classList.toggle("active", parseInt(btn.dataset.day) === currentDay);
  });
  document.getElementById("day-routine-caption").textContent = `Day ${currentDay} · ${getRoutines()[currentDay].name}`;
  document.getElementById("rest-only-group").classList.remove("show");
  document.getElementById("workout-detail-group").classList.add("show");

  document.getElementById("workout-setup-view").style.display = "none";
  document.querySelector(".type-select").style.display = "none";
  document.getElementById("hero-session").classList.add("active");

  updateHeroTimerDisplay();
  timerIntervalId = setInterval(updateHeroTimerDisplay, 1000);
  renderHeroSession();
  switchScreen("screen-workout");
  showToast("진행 중이던 운동 세션을 복원했어요 💪");
  return true;
}

// ===== 목표 텍스트에서 세트 수 / 추천 반복수 파싱 =====
function parseTargetSetCount(target) {
  const match = target.match(/^(\d+)세트/);
  return match ? parseInt(match[1]) : null;
}

function parseSuggestedReps(target) {
  const match = target.match(/(\d+)(?:~\d+)?\s*회/);
  return match ? match[1] : "";
}

// ===== 무게 증감 단위 (0.5kg 고정, 꾹 누르면 연속 증가) =====
function getWeightStep(weight) {
  return 0.5;
}

// ===== 버튼 꾹 누르면 연속 반복 실행 + 오래 누를수록 가속 =====
// 0~1.5초: 0.5kg씩, 0.1초 간격 / 1.5~3초: 1kg씩, 0.08초 간격 / 3초~: 2.5kg씩, 0.06초 간격
let activeHoldStop = null;

function getHoldStage(elapsedMs) {
  if (elapsedMs < 1500) return { delay: 100, multiplier: 1 };
  if (elapsedMs < 3000) return { delay: 80, multiplier: 2 };
  return { delay: 60, multiplier: 5 };
}

function bindHoldRepeat(el, fn) {
  const start = (e) => {
    e.preventDefault();
    if (activeHoldStop) activeHoldStop();

    const startTime = Date.now();
    let timeoutId = null;
    let stopped = false;

    fn(1);

    const scheduleNext = () => {
      const stage = getHoldStage(Date.now() - startTime);
      timeoutId = setTimeout(() => {
        if (stopped) return;
        fn(stage.multiplier);
        scheduleNext();
      }, stage.delay);
    };

    const initialDelayId = setTimeout(scheduleNext, 400);
    activeHoldStop = () => {
      stopped = true;
      clearTimeout(initialDelayId);
      clearTimeout(timeoutId);
      activeHoldStop = null;
    };
  };
  el.addEventListener("pointerdown", start);
}

document.addEventListener("pointerup", () => { if (activeHoldStop) activeHoldStop(); });
document.addEventListener("pointercancel", () => { if (activeHoldStop) activeHoldStop(); });

// ===== 전역 버튼 눌림 시각효과 (iOS Safari는 :active가 안정적이지 않아 JS로 처리) =====
document.addEventListener("pointerdown", (e) => {
  const btn = e.target.closest("button");
  if (btn) btn.classList.add("pressed");
});

function clearPressedButtons() {
  document.querySelectorAll("button.pressed").forEach(b => b.classList.remove("pressed"));
}

document.addEventListener("pointerup", clearPressedButtons);
document.addEventListener("pointercancel", clearPressedButtons);

// ===== 기준 무게 관리 =====
function getBaseWeights() {
  try {
    const raw = localStorage.getItem(BASEWEIGHT_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveBaseWeights(weights) {
  localStorage.setItem(BASEWEIGHT_KEY, JSON.stringify(weights));
}

function getBaseWeight(name) {
  const weights = getBaseWeights();
  return weights[name] !== undefined ? weights[name] : null;
}

function getDefaultBaseWeightsForGender() {
  return getGender() === "female" ? DEFAULT_BASE_WEIGHTS_FEMALE : DEFAULT_BASE_WEIGHTS_MALE;
}

function seedDefaultBaseWeights() {
  const existing = localStorage.getItem(BASEWEIGHT_KEY);
  if (existing) return; // 이미 값이 있으면(직접 수정했든 아니든) 덮어쓰지 않음
  saveBaseWeights({ ...getDefaultBaseWeightsForGender() });
}

// ===== 체중 기반 기준무게 자동 계산 (남성표는 80kg, 여성표는 60kg 기준으로 잡은 값) =====
const AUTO_WEIGHT_REFERENCE_BODYWEIGHT_MALE = 80;
const AUTO_WEIGHT_REFERENCE_BODYWEIGHT_FEMALE = 60;

function computeAutoBaseWeights(bodyweight) {
  const isFemale = getGender() === "female";
  const table = isFemale ? DEFAULT_BASE_WEIGHTS_FEMALE : DEFAULT_BASE_WEIGHTS_MALE;
  const reference = isFemale ? AUTO_WEIGHT_REFERENCE_BODYWEIGHT_FEMALE : AUTO_WEIGHT_REFERENCE_BODYWEIGHT_MALE;
  const scale = bodyweight / reference;
  const result = {};
  Object.entries(table).forEach(([name, val]) => {
    const scaled = Math.max(0, Math.round((val * scale) / 2.5) * 2.5);
    result[name] = scaled;
  });
  return result;
}

function promptSetBaseWeight(name, idx) {
  const current = getBaseWeight(name);
  const input = prompt(`${name}의 기준 무게를 kg로 입력해주세요:`, current !== null ? current : "");
  if (input === null || input.trim() === "") return;
  const num = parseFloat(input);
  if (isNaN(num)) return;

  const weights = getBaseWeights();
  weights[name] = num;
  saveBaseWeights(weights);

  currentExercises[idx].weight = num;
  renderExercises();
}

const THEME_KEY = "monster-project-theme";

function getTheme() {
  return localStorage.getItem(THEME_KEY) || "dark";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  document.getElementById("theme-toggle-btn").textContent = theme === "dark" ? "🌙" : "☀️";
}

function toggleTheme() {
  applyTheme(getTheme() === "dark" ? "light" : "dark");
}

// ===== 이미 저장된 데이터 중 잘못된 durationMinutes 값 정리 (1회성 마이그레이션) =====
function migrateCorruptedDurations() {
  const logs = getLogs();
  let changed = false;

  Object.keys(logs).forEach(dateKey => {
    const raw = logs[dateKey].durationMinutes;
    if (raw === undefined) return;
    const clean = toValidMinutes(raw);
    if (clean !== raw) {
      logs[dateKey].durationMinutes = clean;
      changed = true;
    }
  });

  if (changed) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  }
}

// ===== 초기화 =====
function init() {
  seedDefaultBaseWeights();
  migrateCorruptedDurations();
  applyTheme(getTheme());

  const today = new Date();
  const dateStr = today.toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" });
  document.getElementById("today-date").textContent = dateStr;

  document.querySelectorAll(".day-tab").forEach(btn => {
    btn.addEventListener("click", () => selectDay(parseInt(btn.dataset.day)));
  });

  document.querySelectorAll(".type-tab").forEach(btn => {
    btn.addEventListener("click", () => selectType(btn.dataset.type));
  });

  document.getElementById("add-exercise-btn").addEventListener("click", openExerciseModal);
  document.getElementById("save-log-btn").addEventListener("click", () => saveLog());
  document.getElementById("start-workout-btn").addEventListener("click", startWorkoutSession);
  document.getElementById("finish-workout-btn").addEventListener("click", finishWorkoutSession);
  document.getElementById("rest-day-btn").addEventListener("click", saveRestDay);
  document.getElementById("close-modal-btn").addEventListener("click", closeExerciseModal);
  document.getElementById("cancel-edit-btn").addEventListener("click", cancelEditing);
  document.getElementById("exercise-search").addEventListener("input", (e) => {
    renderExerciseModalList(e.target.value);
  });
  document.getElementById("toggle-filter-btn").addEventListener("click", () => {
    showAllExercisesInModal = !showAllExercisesInModal;
    updateFilterToggleLabel();
    renderExerciseModalList(document.getElementById("exercise-search").value);
  });

  document.getElementById("profile-btn").addEventListener("click", openProfileModal);
  document.getElementById("close-profile-btn").addEventListener("click", closeProfileModal);
  document.getElementById("save-profile-btn").addEventListener("click", handleSaveProfile);

  document.querySelectorAll("#gender-select .segmented-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#gender-select .segmented-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  document.querySelectorAll("#goalmode-select .segmented-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#goalmode-select .segmented-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
  ["profile-name", "profile-height", "profile-weight"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderProfileResultFromInputs);
  });

  document.getElementById("tip-btn").addEventListener("click", openTipModal);
  document.getElementById("close-tip-btn").addEventListener("click", closeTipModal);
  document.getElementById("monthly-report-btn").addEventListener("click", openReportModal);
  document.getElementById("close-report-btn").addEventListener("click", closeReportModal);
  document.getElementById("theme-toggle-btn").addEventListener("click", toggleTheme);
  initGuideModal();

  document.getElementById("export-data-btn").addEventListener("click", exportData);
  document.getElementById("import-data-btn").addEventListener("click", () => {
    document.getElementById("import-file-input").click();
  });
  document.getElementById("import-file-input").addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      importData(e.target.files[0]);
      e.target.value = "";
    }
  });

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.addEventListener("click", () => switchScreen(btn.dataset.screen));
  });

  document.getElementById("history-profile-summary").addEventListener("click", openProfileModal);

  selectType("gym");
  initCalendarNav();
  switchScreen("screen-history");
  renderHistory();

  restoreActiveSession();
}

// ===== 하단 탭 화면 전환 =====
function switchScreen(screenId) {
  document.querySelectorAll(".screen").forEach(el => {
    el.classList.toggle("active", el.id === screenId);
  });
  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.screen === screenId);
  });
}

// ===== 타입 선택 (기구 / 맨몸 / 휴식) =====
function selectType(type) {
  if (heroActive) return;

  currentType = type;
  document.querySelectorAll(".type-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.type === type);
  });

  const restGroup = document.getElementById("rest-only-group");
  const detailGroup = document.getElementById("workout-detail-group");

  if (type === "rest") {
    restGroup.classList.add("show");
    detailGroup.classList.remove("show");
  } else {
    restGroup.classList.remove("show");
    detailGroup.classList.add("show");
    currentMode = type;
    selectDay(currentDay);
  }
}

// ===== Day 선택 =====
function selectDay(day) {
  currentDay = day;
  document.querySelectorAll(".day-tab").forEach(btn => {
    btn.classList.toggle("active", parseInt(btn.dataset.day) === day);
  });

  const captionEl = document.getElementById("day-routine-caption");
  if (captionEl) {
    captionEl.textContent = `Day ${day} · ${getRoutines()[day].name}`;
  }

  const base = getRoutines()[day].exercises.map(ex => {
    const baseWeight = getBaseWeight(ex.name);
    return {
      name: ex.name,
      baseTarget: ex.target,
      target: ex.target,
      checked: false,
      weight: baseWeight !== null ? baseWeight : "",
      completedSets: [],
      cardioLog: null,
      currentReps: parseSuggestedReps(ex.target),
      custom: false
    };
  });

  currentExercises = base;
  openExerciseIndex = null;
  renderExercises();
}

// ===== 운동 목록 렌더링 (아코디언 + 실시간 세트 로깅) =====
function renderExercises() {
  const view = document.getElementById("routine-view");
  view.innerHTML = "";

  const isBodyweight = currentMode === "bodyweight";
  let cardioHeaderInserted = false;

  currentExercises.forEach((ex, idx) => {
    if (isCardioDistanceExercise(ex.name) && !cardioHeaderInserted) {
      const sectionHeader = document.createElement("div");
      sectionHeader.className = "exercise-section-header";
      sectionHeader.textContent = "💨 유산소";
      view.appendChild(sectionHeader);
      cardioHeaderInserted = true;
    }

    const isOpen = openExerciseIndex === idx;
    const completedSets = ex.completedSets || [];
    const targetSetCount = parseTargetSetCount(ex.target);

    const card = document.createElement("div");
    card.className = "exercise-card" + (isOpen ? " open" : "");

    // ---- 압축 행 (체크박스 + 이름 + 진행 배지, 탭하면 펼침) ----
    const row = document.createElement("div");
    row.className = "exercise-row";

    const checkBtn = document.createElement("button");
    checkBtn.className = "exercise-check" + (ex.checked ? " checked" : "");
    checkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentExercises[idx].checked = !currentExercises[idx].checked;
      renderExercises();
    });

    const nameSpan = document.createElement("div");
    nameSpan.className = "exercise-name";
    nameSpan.textContent = `${idx + 1}. ${ex.name}${idx === 0 && !ex.custom ? " ⭐" : ""}`;

    row.appendChild(checkBtn);
    row.appendChild(nameSpan);

    if (ex.cardioLog) {
      const badge = document.createElement("span");
      badge.className = "set-progress-badge";
      badge.textContent = `${ex.cardioLog.distanceKm}km`;
      row.appendChild(badge);
    } else if (completedSets.length > 0) {
      const badge = document.createElement("span");
      badge.className = "set-progress-badge";
      badge.textContent = targetSetCount ? `${completedSets.length}/${targetSetCount}` : `${completedSets.length}세트`;
      row.appendChild(badge);
    }

    row.appendChild(buildInfoButton(ex.name));

    const chevron = document.createElement("span");
    chevron.className = "exercise-chevron";
    chevron.textContent = "▸";
    row.appendChild(chevron);

    row.addEventListener("click", () => {
      openExerciseIndex = isOpen ? null : idx;
      renderExercises();
    });

    card.appendChild(row);

    // ---- 펼쳐진 상세 (목표 + 기준무게 설정만 — 세트 기록은 "운동 시작" 후 진행) ----
    if (isOpen) {
      const detail = document.createElement("div");
      detail.className = "exercise-detail";

      const targetLine = document.createElement("div");
      targetLine.className = "exercise-target";
      targetLine.textContent = ex.target;
      detail.appendChild(targetLine);

      const listSug = getProgressionSuggestion(ex.name, ex.target);
      if (listSug) {
        detail.appendChild(buildSuggestionEl(listSug, ex.weight, (w) => {
          currentExercises[idx].weight = w;
          renderExercises();
        }));
      }

      if (!isBodyweight && !isCardioDistanceExercise(ex.name)) {
        const weightControl = document.createElement("div");
        weightControl.className = "weight-control";

        const baseWeight = getBaseWeight(ex.name);
        const baseLine = document.createElement("div");
        baseLine.className = "weight-base-line";
        baseLine.innerHTML = `<span>${baseWeight !== null ? `기준무게 ${baseWeight}kg` : "기준무게 미설정"}</span>`;
        const editBtn = document.createElement("button");
        editBtn.className = "weight-edit-btn";
        editBtn.textContent = "설정";
        editBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          promptSetBaseWeight(ex.name, idx);
        });
        baseLine.appendChild(editBtn);
        weightControl.appendChild(baseLine);

        const adjustRow = document.createElement("div");
        adjustRow.className = "weight-adjust-row";

        const step = getWeightStep(ex.weight);

        const weightDisplay = document.createElement("div");
        weightDisplay.className = "weight-display";

        const renderWeightDisplay = () => {
          const w = currentExercises[idx].weight;
          weightDisplay.innerHTML = w !== ""
            ? `<span class="num">${w}</span><span class="unit">kg</span>`
            : `<span class="placeholder-text">무게 미입력</span>`;
        };
        renderWeightDisplay();

        const minusBtn = document.createElement("button");
        minusBtn.className = "weight-adjust-btn";
        minusBtn.textContent = `－${step}`;
        minusBtn.addEventListener("click", (e) => e.stopPropagation());
        bindHoldRepeat(minusBtn, (multiplier) => {
          const cur = parseFloat(currentExercises[idx].weight) || 0;
          const s = getWeightStep(cur) * multiplier;
          currentExercises[idx].weight = Math.round((Math.max(0, cur - s)) * 10) / 10;
          renderWeightDisplay();
        });

        const plusBtn = document.createElement("button");
        plusBtn.className = "weight-adjust-btn";
        plusBtn.textContent = `+${step}`;
        plusBtn.addEventListener("click", (e) => e.stopPropagation());
        bindHoldRepeat(plusBtn, (multiplier) => {
          const cur = parseFloat(currentExercises[idx].weight) || 0;
          const s = getWeightStep(cur) * multiplier;
          currentExercises[idx].weight = Math.round((cur + s) * 10) / 10;
          renderWeightDisplay();
        });

        adjustRow.appendChild(minusBtn);
        adjustRow.appendChild(weightDisplay);
        adjustRow.appendChild(plusBtn);
        weightControl.appendChild(adjustRow);

        detail.appendChild(weightControl);
      }

      if (idx === 0 && !ex.custom) {
        const coreNote = document.createElement("div");
        coreNote.className = "core-lift-note";
        coreNote.textContent = "⭐ 이 루틴의 대운동 · 고정";
        detail.appendChild(coreNote);
      } else {
        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-exercise";
        removeBtn.textContent = ex.custom ? "운동 삭제" : "오늘 목록에서 제외";
        removeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          currentExercises.splice(idx, 1);
          openExerciseIndex = null;
          renderExercises();
        });
        detail.appendChild(removeBtn);
      }

      card.appendChild(detail);
    }

    view.appendChild(card);
  });
}

// ===== 운동 검색 모달 =====
// ===== Day별 관련 운동 카테고리 (운동 추가 모달 필터링용) — 상체A/상+하체A/상체B/상+하체B 구조 =====
const DAY_MUSCLE_CATEGORIES = {
  1: ["가슴", "어깨", "팔"],
  2: ["하체", "가슴", "어깨", "팔"],
  3: ["등", "어깨", "팔"],
  4: ["하체", "등", "어깨"]
};

let showAllExercisesInModal = false;

function getRelevantCategories() {
  const dayCats = DAY_MUSCLE_CATEGORIES[currentDay] || [];
  return [...dayCats, "코어", "유산소"];
}

function openExerciseModal() {
  showAllExercisesInModal = false;
  updateFilterToggleLabel();
  document.getElementById("exercise-modal").classList.add("open");
  const searchInput = document.getElementById("exercise-search");
  searchInput.value = "";
  renderExerciseModalList("");
  searchInput.focus();
}

function updateFilterToggleLabel() {
  const btn = document.getElementById("toggle-filter-btn");
  if (!btn) return;
  btn.textContent = showAllExercisesInModal
    ? "이 루틴에 맞는 운동만 보기"
    : "전체 운동 보기";
}

function closeExerciseModal() {
  document.getElementById("exercise-modal").classList.remove("open");
}

function renderExerciseModalList(query) {
  const list = document.getElementById("exercise-list");
  list.innerHTML = "";

  const q = query.trim().toLowerCase();
  const relevantCats = getRelevantCategories();

  let filtered = getMasterList().filter(ex => ex.name.toLowerCase().includes(q));
  if (!showAllExercisesInModal) {
    filtered = filtered.filter(ex => relevantCats.includes(ex.category));
  }

  if (filtered.length === 0) {
    list.innerHTML = `<div class="modal-empty">검색 결과가 없어요. 아래에서 직접 추가해보세요.</div>`;
    const addDirectBtn = document.createElement("div");
    addDirectBtn.className = "modal-item";
    addDirectBtn.textContent = `"${query}" 직접 추가하기`;
    addDirectBtn.addEventListener("click", () => selectExerciseFromModal(query.trim()));
    if (query.trim()) list.appendChild(addDirectBtn);
    return;
  }

  let lastCategory = null;
  filtered.forEach(ex => {
    if (ex.category !== lastCategory) {
      const catLabel = document.createElement("div");
      catLabel.className = "modal-cat-label";
      catLabel.textContent = ex.category;
      list.appendChild(catLabel);
      lastCategory = ex.category;
    }

    const item = document.createElement("div");
    item.className = "modal-item";
    item.innerHTML = `
      <div class="modal-item-text">
        <div class="modal-item-name">${ex.name}</div>
        ${ex.note ? `<div class="modal-item-note">${ex.note}</div>` : ""}
      </div>
    `;
    item.appendChild(buildInfoButton(ex.name));
    item.addEventListener("click", () => selectExerciseFromModal(ex.name));
    list.appendChild(item);
  });
}

function selectExerciseFromModal(name) {
  if (!name) return;

  const baseWeight = getBaseWeight(name);
  currentExercises.push({
    name: name,
    target: "직접 기록",
    checked: false,
    weight: baseWeight !== null ? baseWeight : "",
    completedSets: [],
    cardioLog: null,
    currentReps: "",
    custom: true
  });

  closeExerciseModal();
  openExerciseIndex = currentExercises.length - 1;
  renderExercises();
}

// ===== 운동 시작 (히어로 세션) =====
function startWorkoutSession() {
  if (currentExercises.length === 0) {
    alert("운동 목록이 비어있어요. 운동을 하나 이상 추가해주세요.");
    return;
  }

  heroActive = true;
  workoutStartTime = Date.now();
  const firstUnchecked = currentExercises.findIndex(ex => !ex.checked);
  heroIndex = firstUnchecked === -1 ? 0 : firstUnchecked;

  document.getElementById("workout-setup-view").style.display = "none";
  document.querySelector(".type-select").style.display = "none";
  document.getElementById("hero-session").classList.add("active");

  updateHeroTimerDisplay();
  timerIntervalId = setInterval(updateHeroTimerDisplay, 1000);

  persistActiveSession();
  renderHeroSession();
}

function finishWorkoutSession() {
  if (!confirm("운동을 종료하고 저장할까요?")) return;

  const durationMinutes = Math.max(1, Math.round((Date.now() - workoutStartTime) / 60000));

  clearInterval(timerIntervalId);
  timerIntervalId = null;
  stopRestTimer();
  heroActive = false;
  clearActiveSession();

  document.getElementById("hero-session").classList.remove("active");
  document.getElementById("workout-setup-view").style.display = "block";
  document.querySelector(".type-select").style.display = "grid";

  saveLog(durationMinutes);
  selectDay(currentDay);
  switchScreen("screen-history");
}

function formatElapsed(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function updateHeroTimerDisplay() {
  const el = document.getElementById("hero-timer");
  if (el && workoutStartTime) {
    el.textContent = formatElapsed(Date.now() - workoutStartTime);
  }
}

// ===== 히어로 세션 렌더링 (칩 스트립 + 큰 카드) =====
// ===== 히어로 카드 좌우 스와이프로 운동 이동 =====
let heroTouchStartX = null;

function setupHeroSwipe() {
  const card = document.getElementById("hero-card");
  if (!card || card.dataset.swipeBound) return;
  card.dataset.swipeBound = "true";

  card.addEventListener("touchstart", (e) => {
    heroTouchStartX = e.touches[0].clientX;
  }, { passive: true });

  card.addEventListener("touchend", (e) => {
    if (heroTouchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - heroTouchStartX;
    heroTouchStartX = null;

    if (Math.abs(deltaX) < 50) return;

    if (deltaX < 0 && heroIndex < currentExercises.length - 1) {
      heroIndex++;
      persistActiveSession();
      renderHeroSession();
    } else if (deltaX > 0 && heroIndex > 0) {
      heroIndex--;
      persistActiveSession();
      renderHeroSession();
    }
  }, { passive: true });
}

// ===== 거리 기반 유산소 카드 (시간+거리 입력, 완료 후 페이스/속도 표시) =====
function renderCardioCard(card, ex) {
  const cardio = ex.cardioLog;

  if (cardio) {
    const summary = document.createElement("div");
    summary.className = "cardio-summary";
    summary.innerHTML = `
      <div class="cardio-summary-row"><span>시간</span><span>${cardio.durationMin}분</span></div>
      <div class="cardio-summary-row"><span>거리</span><span>${cardio.distanceKm}km</span></div>
      <div class="cardio-summary-row"><span>페이스</span><span>${formatPace(cardio.durationMin, cardio.distanceKm)}</span></div>
      <div class="cardio-summary-row"><span>속도</span><span>${formatSpeed(cardio.durationMin, cardio.distanceKm)}</span></div>
    `;
    card.appendChild(summary);

    const editBtn = document.createElement("button");
    editBtn.className = "secondary-btn";
    editBtn.textContent = "다시 입력";
    editBtn.addEventListener("click", () => {
      ex.cardioLog = null;
      ex.checked = false;
      persistActiveSession();
      renderHeroSession();
    });
    card.appendChild(editBtn);
    return;
  }

  const inputRow = document.createElement("div");
  inputRow.className = "cardio-input-row";

  const durationWrap = document.createElement("div");
  durationWrap.className = "cardio-input-group";
  durationWrap.innerHTML = `<label>시간 (분)</label>`;
  const durationInput = document.createElement("input");
  durationInput.type = "number";
  durationInput.inputMode = "decimal";
  durationInput.placeholder = "예: 25";
  durationWrap.appendChild(durationInput);

  const distanceWrap = document.createElement("div");
  distanceWrap.className = "cardio-input-group";
  distanceWrap.innerHTML = `<label>거리 (km)</label>`;
  const distanceInput = document.createElement("input");
  distanceInput.type = "number";
  distanceInput.inputMode = "decimal";
  distanceInput.placeholder = "예: 2.5";
  distanceWrap.appendChild(distanceInput);

  inputRow.appendChild(durationWrap);
  inputRow.appendChild(distanceWrap);
  card.appendChild(inputRow);

  const previewEl = document.createElement("div");
  previewEl.className = "cardio-preview";
  previewEl.textContent = "시간과 거리를 입력하면 페이스·속도가 계산돼요";
  card.appendChild(previewEl);

  const updatePreview = () => {
    const d = parseFloat(durationInput.value);
    const dist = parseFloat(distanceInput.value);
    if (d > 0 && dist > 0) {
      previewEl.textContent = `페이스 ${formatPace(d, dist)} · 속도 ${formatSpeed(d, dist)}`;
    } else {
      previewEl.textContent = "시간과 거리를 입력하면 페이스·속도가 계산돼요";
    }
  };
  durationInput.addEventListener("input", updatePreview);
  distanceInput.addEventListener("input", updatePreview);

  const completeBtn = document.createElement("button");
  completeBtn.className = "hero-complete-btn";
  completeBtn.textContent = "기록 완료";
  completeBtn.addEventListener("click", () => {
    const d = parseFloat(durationInput.value);
    const dist = parseFloat(distanceInput.value);
    if (!d || !dist || d <= 0 || dist <= 0) {
      alert("시간과 거리를 정확히 입력해주세요.");
      return;
    }
    ex.cardioLog = { durationMin: d, distanceKm: dist };
    ex.checked = true;
    persistActiveSession();
    renderHeroSession();
  });
  card.appendChild(completeBtn);
}

function renderHeroSession() {
  setupHeroSwipe();
  const chipStrip = document.getElementById("hero-chip-strip");
  chipStrip.innerHTML = "";

  currentExercises.forEach((ex, idx) => {
    const chip = document.createElement("div");
    const isDone = (ex.completedSets || []).length > 0 || ex.checked;
    chip.className = "chip" + (idx === heroIndex ? " current" : (isDone ? " done" : ""));
    chip.textContent = `${idx + 1}. ${ex.name}`;
    chip.addEventListener("click", () => {
      heroIndex = idx;
      persistActiveSession();
      renderHeroSession();
    });
    chipStrip.appendChild(chip);

    if (idx === heroIndex) {
      requestAnimationFrame(() => {
        chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
    }
  });

  const ex = currentExercises[heroIndex];
  if (!ex) return;

  const card = document.getElementById("hero-card");
  card.innerHTML = "";

  const isBodyweight = currentMode === "bodyweight";
  const completedSets = ex.completedSets || [];
  const targetSetCount = parseTargetSetCount(ex.target);
  const denom = targetSetCount || Math.max(completedSets.length, 1);
  const fraction = Math.min(1, completedSets.length / denom);

  const countLabel = document.createElement("div");
  countLabel.className = "hero-ex-count";
  countLabel.textContent = `EXERCISE ${heroIndex + 1} / ${currentExercises.length}`;
  card.appendChild(countLabel);

  const nameEl = document.createElement("div");
  nameEl.className = "hero-ex-name";
  nameEl.textContent = ex.name;
  nameEl.appendChild(buildInfoButton(ex.name));
  card.appendChild(nameEl);

  const targetEl = document.createElement("div");
  targetEl.className = "hero-ex-target";
  targetEl.textContent = ex.target;
  card.appendChild(targetEl);

  const lastRecord = getLastRecordForExercise(ex.name);
  if (lastRecord) {
    const lastEl = document.createElement("div");
    lastEl.className = "hero-last-record";
    lastEl.textContent = `지난 기록 · ${lastRecord.date.slice(5).replace("-", "/")} · ${lastRecord.text}`;
    card.appendChild(lastEl);
  }

  const heroSug = getProgressionSuggestion(ex.name, ex.target);
  if (heroSug) {
    card.appendChild(buildSuggestionEl(heroSug, ex.weight, (w) => {
      currentExercises[heroIndex].weight = w;
      persistActiveSession();
      renderHeroSession();
    }));
  }

  if (isCardioDistanceExercise(ex.name)) {
    renderCardioCard(card, ex);
    return;
  }

  const ringWrap = document.createElement("div");
  ringWrap.className = "hero-ring-wrap";
  const ring = document.createElement("div");
  ring.className = "hero-ring";
  const deg = Math.round(fraction * 360);
  ring.style.background = `conic-gradient(var(--accent) 0deg ${deg}deg, var(--surface-2) ${deg}deg 360deg)`;
  const ringInner = document.createElement("div");
  ringInner.className = "hero-ring-inner";
  if (isBodyweight) {
    ringInner.innerHTML = `
      <div><span class="hero-weight-num">${completedSets.length}</span><span class="hero-weight-unit"> / ${targetSetCount || "?"}</span></div>
      <div class="hero-set-fraction">세트 완료</div>
    `;
  } else {
    ringInner.innerHTML = `
      <div><span class="hero-weight-num">${ex.weight !== "" ? ex.weight : "-"}</span><span class="hero-weight-unit"> kg</span></div>
      <div class="hero-set-fraction">${completedSets.length} / ${targetSetCount || "?"} 세트</div>
    `;
  }
  ring.appendChild(ringInner);
  ringWrap.appendChild(ring);
  card.appendChild(ringWrap);

  const heroWeightNumEl = ringInner.querySelector(".hero-weight-num");

  const stepRow = document.createElement("div");
  stepRow.className = "hero-step-row";

  if (!isBodyweight) {
    const step = getWeightStep(ex.weight);

    const minusBtn = document.createElement("button");
    minusBtn.className = "hero-step-btn";
    minusBtn.textContent = `－${step}`;
    bindHoldRepeat(minusBtn, (multiplier) => {
      const cur = parseFloat(currentExercises[heroIndex].weight) || 0;
      const s = getWeightStep(cur) * multiplier;
      currentExercises[heroIndex].weight = Math.round((Math.max(0, cur - s)) * 10) / 10;
      if (heroWeightNumEl) heroWeightNumEl.textContent = currentExercises[heroIndex].weight;
      persistActiveSession();
    });
    stepRow.appendChild(minusBtn);
  }

  const repsInput = document.createElement("input");
  repsInput.type = "text";
  repsInput.className = "hero-reps-input";
  repsInput.placeholder = "반복수";
  repsInput.value = ex.currentReps || "";
  repsInput.addEventListener("input", (e) => {
    currentExercises[heroIndex].currentReps = e.target.value;
    persistActiveSession();
  });
  stepRow.appendChild(repsInput);

  if (!isBodyweight) {
    const step = getWeightStep(ex.weight);
    const plusBtn = document.createElement("button");
    plusBtn.className = "hero-step-btn";
    plusBtn.textContent = `+${step}`;
    bindHoldRepeat(plusBtn, (multiplier) => {
      const cur = parseFloat(currentExercises[heroIndex].weight) || 0;
      const s = getWeightStep(cur) * multiplier;
      currentExercises[heroIndex].weight = Math.round((cur + s) * 10) / 10;
      if (heroWeightNumEl) heroWeightNumEl.textContent = currentExercises[heroIndex].weight;
      persistActiveSession();
    });
    stepRow.appendChild(plusBtn);
  }

  card.appendChild(stepRow);

  const completeBtn = document.createElement("button");
  completeBtn.className = "hero-complete-btn";
  completeBtn.textContent = `세트 완료 (${completedSets.length + 1})`;
  completeBtn.addEventListener("click", () => {
    const target = currentExercises[heroIndex];
    const weightVal = target.weight !== "" ? target.weight : 0;
    const repsVal = target.currentReps || "";
    if (!target.completedSets) target.completedSets = [];
    target.completedSets.push({ weight: weightVal, reps: repsVal });
    target.checked = true;
    persistActiveSession();
    startRestTimer();
    renderHeroSession();
  });
  card.appendChild(completeBtn);

  const restPill = document.createElement("div");
  restPill.id = "rest-timer-pill";
  restPill.className = "rest-timer-pill";
  restPill.style.display = restEndTime ? "flex" : "none";
  restPill.addEventListener("click", () => {
    stopRestTimer();
  });
  card.appendChild(restPill);
  updateRestTimerDisplay();

  if (completedSets.length > 0) {
    const logList = document.createElement("div");
    logList.className = "hero-set-log-list";
    completedSets.forEach((s, sIdx) => {
      const item = document.createElement("div");
      item.className = "set-log-item";
      item.innerHTML = `<span>${sIdx + 1}세트 · ${isBodyweight ? "" : s.weight + "kg × "}${s.reps || "-"}회</span>`;
      const removeBtn = document.createElement("button");
      removeBtn.className = "set-log-remove";
      removeBtn.textContent = "✕";
      removeBtn.addEventListener("click", () => {
        currentExercises[heroIndex].completedSets.splice(sIdx, 1);
        if (currentExercises[heroIndex].completedSets.length === 0) {
          currentExercises[heroIndex].checked = false;
        }
        persistActiveSession();
        renderHeroSession();
      });
      item.appendChild(removeBtn);
      logList.appendChild(item);
    });
    card.appendChild(logList);
  }
}

// ===== 세트 간 휴식 타이머 (기본 90초, 탭하면 건너뛰기) =====
const REST_SECONDS = 90;

function startRestTimer() {
  restEndTime = Date.now() + REST_SECONDS * 1000;
  if (restIntervalId) clearInterval(restIntervalId);
  restIntervalId = setInterval(updateRestTimerDisplay, 500);
  updateRestTimerDisplay();
}

function stopRestTimer() {
  restEndTime = null;
  if (restIntervalId) {
    clearInterval(restIntervalId);
    restIntervalId = null;
  }
  const pill = document.getElementById("rest-timer-pill");
  if (pill) pill.style.display = "none";
}

function updateRestTimerDisplay() {
  const pill = document.getElementById("rest-timer-pill");
  if (!pill) return;

  if (!restEndTime) {
    pill.style.display = "none";
    return;
  }

  const remaining = restEndTime - Date.now();
  if (remaining <= 0) {
    stopRestTimer();
    return;
  }

  const sec = Math.ceil(remaining / 1000);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  pill.style.display = "flex";
  pill.innerHTML = `💨 휴식 ${m}:${String(s).padStart(2, "0")} <span class="hint">탭하면 건너뛰기</span>`;
}

// ===== 해당 운동의 가장 최근 기록 조회 =====
function getLastRecordForExercise(name) {
  const logs = getLogs();
  const todayKey = getLocalDateKey();
  const dates = Object.keys(logs).filter(k => k !== todayKey).sort().reverse();
  const isCardio = isCardioDistanceExercise(name);

  for (const dateKey of dates) {
    const entry = logs[dateKey];
    if (!entry || entry.day === "rest" || !Array.isArray(entry.exercises)) continue;
    const match = entry.exercises.find(e => e.name === name);

    if (isCardio && match && match.cardio) {
      const c = match.cardio;
      const text = `${c.distanceKm}km · ${c.durationMin}분 · ${formatPace(c.durationMin, c.distanceKm)}`;
      return { date: dateKey, text: text };
    }

    if (!isCardio && match && Array.isArray(match.sets) && match.sets.length > 0) {
      const best = match.sets.reduce((a, b) => ((parseFloat(b.weight) || 0) > (parseFloat(a.weight) || 0) ? b : a), match.sets[0]);
      const text = currentMode === "bodyweight"
        ? `${best.reps || "-"}회 × ${match.sets.length}세트`
        : `${best.weight}kg × ${best.reps || "-"}회`;
      return { date: dateKey, text: text };
    }
  }
  return null;
}

// ===== 운동 시간 값 안전 검증 (잘못된 값이 들어와도 숫자 또는 undefined만 반환) =====
function toValidMinutes(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

// ===== 로그 저장 =====
function saveLog(explicitDurationMinutes) {
  const logs = getLogs();
  const dateKey = editingDateKey || getLocalDateKey();
  const existing = logs[dateKey];
  const rawDuration = explicitDurationMinutes !== undefined
    ? explicitDurationMinutes
    : (existing ? existing.durationMinutes : undefined);
  const durationMinutes = toValidMinutes(rawDuration);

  logs[dateKey] = {
    day: currentDay,
    dayName: getRoutines()[currentDay].name,
    mode: currentMode,
    durationMinutes: durationMinutes,
    exercises: currentExercises.map(ex => ({
      name: ex.name,
      checked: ex.checked || (ex.completedSets && ex.completedSets.length > 0) || !!ex.cardioLog,
      weight: ex.weight,
      sets: ex.completedSets || [],
      cardio: ex.cardioLog || null
    })),
    timestamp: new Date().toISOString()
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));

  const weights = getBaseWeights();
  currentExercises.forEach(ex => {
    if (ex.weight !== "" && ex.weight !== null && !isNaN(parseFloat(ex.weight))) {
      weights[ex.name] = parseFloat(ex.weight);
    }
  });
  saveBaseWeights(weights);

  showToast(editingDateKey ? `${dateKey} 기록 수정 완료 ✓` : "오늘 기록 저장 완료 💪");

  if (editingDateKey) {
    editingDateKey = null;
    updateEditingBanner();
  }

  renderHistory();
}

// ===== 과거 날짜 기록 불러와서 수정 =====
function loadEntryForEditing(dateKey, entry) {
  editingDateKey = dateKey;
  currentDay = entry.day;
  currentMode = entry.mode || "gym";
  currentType = currentMode;

  document.getElementById("rest-only-group").classList.remove("show");
  document.getElementById("workout-detail-group").classList.add("show");
  document.querySelectorAll(".type-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.type === currentType);
  });
  document.querySelectorAll(".day-tab").forEach(btn => {
    btn.classList.toggle("active", parseInt(btn.dataset.day) === currentDay);
  });
  document.getElementById("day-routine-caption").textContent = `Day ${currentDay} · ${getRoutines()[currentDay].name}`;

  const routines = getRoutines();

  currentExercises = entry.exercises.map(ex => {
    const routineMatch = routines[currentDay].exercises.find(r => r.name === ex.name);
    const restoredSets = Array.isArray(ex.sets) ? ex.sets : [];
    const target = routineMatch ? routineMatch.target : "직접 기록";
    const lastSet = restoredSets.length ? restoredSets[restoredSets.length - 1] : null;
    return {
      name: ex.name,
      baseTarget: routineMatch ? routineMatch.target : undefined,
      target: target,
      checked: ex.checked,
      weight: lastSet ? lastSet.weight : ex.weight,
      completedSets: restoredSets,
      cardioLog: ex.cardio || null,
      currentReps: lastSet ? String(lastSet.reps) : parseSuggestedReps(target),
      custom: !routineMatch
    };
  });

  openExerciseIndex = null;
  switchScreen("screen-workout");

  updateEditingBanner();
  renderExercises();
  scrollWorkoutScreenToTop();
}

// ===== 과거 빈 날짜에 새 기록 시작 =====
function startNewEntryForDate(dateKey) {
  editingDateKey = dateKey;
  currentDay = 1;
  selectType("gym");
  updateEditingBanner();
  switchScreen("screen-workout");
  scrollWorkoutScreenToTop();
}

function scrollWorkoutScreenToTop() {
  const el = document.getElementById("screen-workout");
  if (el) el.scrollTo({ top: 0, behavior: "smooth" });
}

function cancelEditing() {
  editingDateKey = null;
  updateEditingBanner();
  selectDay(currentDay);
}

function updateEditingBanner() {
  const banner = document.getElementById("editing-banner");
  const saveBtn = document.getElementById("save-log-btn");
  const restBtn = document.getElementById("rest-day-btn");

  saveBtn.textContent = "기록 편집";

  if (editingDateKey) {
    document.getElementById("editing-banner-text").textContent = `${editingDateKey} 기록 편집 중`;
    banner.classList.add("show");
    restBtn.textContent = `${editingDateKey}를 휴식일로 기록 💤`;
  } else {
    banner.classList.remove("show");
    restBtn.textContent = "오늘은 휴식일이야 💤";
  }
}

// ===== 기록 삭제 =====
function deleteLogEntry(dateKey) {
  if (!confirm(`${dateKey} 기록을 삭제할까요? 되돌릴 수 없어요.`)) return;

  const logs = getLogs();
  delete logs[dateKey];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));

  if (editingDateKey === dateKey) {
    editingDateKey = null;
    updateEditingBanner();
  }

  if (selectedCalendarDate === dateKey) {
    selectedCalendarDate = null;
    document.getElementById("day-detail").innerHTML = "";
  }

  showToast("기록 삭제 완료");
  renderHistory();
}

// ===== 휴식일 저장 =====
function saveRestDay() {
  const logs = getLogs();
  const dateKey = editingDateKey || getLocalDateKey();

  logs[dateKey] = {
    day: "rest",
    dayName: "휴식",
    exercises: [],
    timestamp: new Date().toISOString()
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  showToast(editingDateKey ? `${dateKey} 휴식일로 기록 완료` : "휴식일로 기록했어요 💤");

  if (editingDateKey) {
    editingDateKey = null;
    updateEditingBanner();
  }

  renderHistory();
}

function getLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

// ===== 캘린더 상태 =====
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth(); // 0-indexed
let selectedCalendarDate = null;

function initCalendarNav() {
  document.getElementById("prev-month").addEventListener("click", () => {
    calMonth--;
    if (calMonth < 0) { calMonth = 11; calYear--; }
    renderHistory();
  });
  document.getElementById("next-month").addEventListener("click", () => {
    calMonth++;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    renderHistory();
  });
}

// ===== 표시 중인 달의 통계 (운동 횟수 / 총 시간 / 휴식일) =====
// ===== 운동명 → 카테고리 조회 (월간 리포트 부위별 집계용) =====
function getExerciseCategory(name) {
  const found = MASTER_EXERCISES.find(e => e.name === name) || BODYWEIGHT_MASTER_EXERCISES.find(e => e.name === name);
  return found ? found.category : "기타";
}

// ===== 월간 리포트 생성 =====
function generateMonthlyReport(year, month) {
  const logs = getLogs();
  const ym = `${year}-${String(month + 1).padStart(2, "0")}`;
  const monthKeys = Object.keys(logs).filter(k => k.startsWith(ym)).sort();

  const workoutEntries = monthKeys.map(k => logs[k]).filter(e => e.day !== "rest");
  const restCount = monthKeys.length - workoutEntries.length;

  // 완료율
  let totalEx = 0, doneEx = 0;
  workoutEntries.forEach(e => {
    (e.exercises || []).forEach(ex => {
      totalEx++;
      if (ex.checked) doneEx++;
    });
  });
  const completionRate = totalEx > 0 ? Math.round((doneEx / totalEx) * 100) : 0;

  // 평균 세션 시간
  const durations = workoutEntries.map(e => toValidMinutes(e.durationMinutes)).filter(Boolean);
  const avgDuration = durations.length ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : null;

  // 부위별 세트 볼륨
  const categorySets = {};
  workoutEntries.forEach(e => {
    (e.exercises || []).forEach(ex => {
      if (ex.cardio || !Array.isArray(ex.sets) || ex.sets.length === 0) return;
      const cat = getExerciseCategory(ex.name);
      categorySets[cat] = (categorySets[cat] || 0) + ex.sets.length;
    });
  });
  const topCategories = Object.entries(categorySets).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxCatSets = topCategories.length ? topCategories[0][1] : 1;

  // 운동별 무게 향상 (이 달 첫 기록 vs 마지막 기록)
  const exerciseFirstLast = {};
  workoutEntries.forEach(e => {
    (e.exercises || []).forEach(ex => {
      if (ex.cardio || !Array.isArray(ex.sets) || ex.sets.length === 0) return;
      const maxWeightSet = ex.sets.reduce((max, s) => (parseFloat(s.weight) > parseFloat(max.weight) ? s : max), ex.sets[0]);
      const w = parseFloat(maxWeightSet.weight);
      if (isNaN(w)) return;
      if (!exerciseFirstLast[ex.name]) {
        exerciseFirstLast[ex.name] = { first: w, last: w };
      } else {
        exerciseFirstLast[ex.name].last = w;
      }
    });
  });
  const improvements = Object.entries(exerciseFirstLast)
    .map(([name, v]) => ({ name, delta: v.last - v.first, first: v.first, last: v.last }))
    .filter(v => v.delta > 0)
    .sort((a, b) => b.delta - a.delta)
    .slice(0, 3);

  // 유산소 합계
  let cardioDistance = 0, cardioMinutes = 0;
  workoutEntries.forEach(e => {
    (e.exercises || []).forEach(ex => {
      if (ex.cardio) {
        cardioDistance += parseFloat(ex.cardio.distanceKm) || 0;
        cardioMinutes += parseFloat(ex.cardio.durationMin) || 0;
      }
    });
  });

  return {
    workoutCount: workoutEntries.length,
    restCount,
    completionRate,
    avgDuration,
    topCategories,
    maxCatSets,
    improvements,
    cardioDistance,
    cardioMinutes
  };
}

function renderMonthStats() {
  const container = document.getElementById("month-stats");
  if (!container) return;

  const logs = getLogs();
  const ym = `${calYear}-${String(calMonth + 1).padStart(2, "0")}`;
  const monthKeys = Object.keys(logs).filter(k => k.startsWith(ym));

  const workoutKeys = monthKeys.filter(k => logs[k].day !== "rest");
  const restKeys = monthKeys.filter(k => logs[k].day === "rest");
  const workoutCount = workoutKeys.length;

  container.innerHTML = `
    <div class="stat-cell"><div class="stat-num">${workoutCount}회</div><div class="stat-label">운동</div></div>
    <div class="stat-cell"><div class="stat-num">😴 ${restKeys.length}일</div><div class="stat-label">휴식</div></div>
  `;
}

// ===== 월별 캘린더 렌더링 =====
function renderHistory() {
  renderProfileSummaryCard();
  renderMonthStats();

  const logs = getLogs();
  document.getElementById("calendar-title").textContent = `${calYear}년 ${calMonth + 1}월`;

  const grid = document.getElementById("calendar-grid");
  grid.innerHTML = "";

  const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const todayStr = getLocalDateKey();

  // ---- 이전 달 꼬리 (같은 주에 걸친 전월 날짜를 옅게 표시) ----
  const prevMonthLastDate = new Date(calYear, calMonth, 0).getDate();
  const prevMonthIndex = calMonth === 0 ? 11 : calMonth - 1;
  const prevMonthYear = calMonth === 0 ? calYear - 1 : calYear;

  for (let i = 0; i < firstDayOfWeek; i++) {
    const d = prevMonthLastDate - firstDayOfWeek + 1 + i;
    const dateKey = `${prevMonthYear}-${String(prevMonthIndex + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    grid.appendChild(buildCalendarCell(dateKey, d, logs[dateKey], todayStr, true));
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateKey = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    grid.appendChild(buildCalendarCell(dateKey, d, logs[dateKey], todayStr, false));
  }

  // ---- 다음 달 꼬리 (마지막 주를 채워서 그리드가 어중간하게 끝나지 않게) ----
  const totalSoFar = firstDayOfWeek + daysInMonth;
  const trailingCount = (7 - (totalSoFar % 7)) % 7;
  const nextMonthIndex = calMonth === 11 ? 0 : calMonth + 1;
  const nextMonthYear = calMonth === 11 ? calYear + 1 : calYear;

  for (let d = 1; d <= trailingCount; d++) {
    const dateKey = `${nextMonthYear}-${String(nextMonthIndex + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    grid.appendChild(buildCalendarCell(dateKey, d, logs[dateKey], todayStr, true));
  }

  if (!selectedCalendarDate) {
    document.getElementById("day-detail").innerHTML = "";
  }
}

// ===== 캘린더 셀 하나 생성 (isOtherMonth=true면 전월/익월 날짜, 옅게 표시) =====
function buildCalendarCell(dateKey, dayNum, entry, todayStr, isOtherMonth) {
  const cell = document.createElement("div");
  cell.className = "calendar-day" + (isOtherMonth ? " other-month" : "");
  cell.dataset.datekey = dateKey;
  if (entry) {
    if (entry.day === "rest") {
      cell.classList.add("logged-rest");
    } else if (entry.mode === "bodyweight") {
      cell.classList.add("logged-bw");
    } else {
      cell.classList.add("logged-gym");
    }
  }
  if (dateKey === todayStr) cell.classList.add("today");
  if (dateKey === selectedCalendarDate) cell.classList.add("selected");

  cell.innerHTML = `<span class="cal-day-num">${dayNum}</span>`;
  if (entry) {
    const label = entry.day === "rest" ? "휴식" : `D${entry.day}${entry.mode === "bodyweight" ? "🤸" : ""}`;
    cell.innerHTML += `<span style="font-size:10px;">${label}</span>`;
  }

  cell.addEventListener("click", () => showDayDetail(dateKey, entry));
  return cell;
}

// ===== 세트 기록 표시용 포맷 (배열/레거시 문자열 둘 다 처리) =====
function formatSetsDetail(sets) {
  if (Array.isArray(sets) && sets.length) {
    return sets.map(s => `${s.weight}kg×${s.reps || "-"}`).join(", ");
  }
  if (typeof sets === "string" && sets) return sets;
  return "";
}

// ===== 날짜 클릭 시 상세 기록 표시 =====
function showDayDetail(dateKey, entry) {
  selectedCalendarDate = dateKey;
  document.querySelectorAll(".calendar-day").forEach(c => {
    c.classList.toggle("selected", c.dataset.datekey === dateKey);
  });

  const detail = document.getElementById("day-detail");

  if (!entry) {
    const todayStr = getLocalDateKey();
    const isFuture = dateKey > todayStr;
    detail.innerHTML = `
      <div class="history-entry">
        <div class="h-date">${dateKey}</div>
        <div class="h-summary">기록 없음</div>
        ${isFuture ? "" : `<div class="detail-actions"><button class="edit-btn" id="detail-new-btn">이 날짜 기록 추가하기</button></div>`}
      </div>
    `;
    if (!isFuture) {
      document.getElementById("detail-new-btn").addEventListener("click", () => startNewEntryForDate(dateKey));
    }
    return;
  }

  if (entry.day === "rest") {
    detail.innerHTML = `
      <div class="history-entry">
        <div class="h-date">${dateKey} · 휴식일 💤</div>
        <div class="h-summary">오늘은 쉬는 날이었어요</div>
        <div class="detail-actions">
          <button class="delete-btn" id="detail-delete-btn">삭제</button>
        </div>
      </div>
    `;
    document.getElementById("detail-delete-btn").addEventListener("click", () => deleteLogEntry(dateKey));
    return;
  }

  const doneCount = entry.exercises.filter(e => e.checked).length;
  const totalCount = entry.exercises.length;

  const exLines = entry.exercises.map((ex, i) => {
    const statusClass = ex.checked ? "done" : "missed";
    const mark = ex.checked ? "✓" : "✗";
    let detailStr = "";
    if (ex.cardio) {
      detailStr = ` — ${ex.cardio.distanceKm}km · ${ex.cardio.durationMin}분 · ${formatPace(ex.cardio.durationMin, ex.cardio.distanceKm)}`;
    } else {
      const setsDetail = formatSetsDetail(ex.sets);
      detailStr = setsDetail ? ` — ${setsDetail}` : (ex.weight ? ` — ${ex.weight}kg` : "");
    }
    return `<div class="h-ex-line ${statusClass}"><span class="h-mark">${mark}</span><span class="h-ex-name">${i + 1}. ${ex.name}${detailStr}</span></div>`;
  }).join("");

  detail.innerHTML = `
    <div class="history-entry">
      <div class="h-date">${dateKey} · Day ${entry.day} (${entry.dayName})${entry.mode === "bodyweight" ? " 🤸 맨몸" : ""}</div>
      <div class="h-summary">${doneCount}/${totalCount} 완료${toValidMinutes(entry.durationMinutes) ? ` · ⏱ ${toValidMinutes(entry.durationMinutes)}분` : ""}</div>
      ${exLines}
      <div class="detail-actions">
        <button class="edit-btn" id="detail-edit-btn">수정하기</button>
        <button class="delete-btn" id="detail-delete-btn">삭제</button>
      </div>
    </div>
  `;

  document.getElementById("detail-edit-btn").addEventListener("click", () => loadEntryForEditing(dateKey, entry));
  document.getElementById("detail-delete-btn").addEventListener("click", () => deleteLogEntry(dateKey));
}

// ===== 칭호 카드 HTML 생성 (공용) =====
function buildTitleCardHTML(bmi, workoutCount, displayName, compact) {
  const tier = getBMITier(bmi);
  const level = getWorkoutLevel(workoutCount);
  const levelData = tier[level];
  const title = levelData.title;
  const emoji = levelData.emoji;

  let progressText, progressPct;
  if (level === "base") {
    const remaining = 8 - workoutCount;
    progressText = `1차 전직까지 ${remaining}회`;
    progressPct = Math.min(100, (workoutCount / 8) * 100);
  } else if (level === "mid") {
    const remaining = 16 - workoutCount;
    progressText = `2차 전직까지 ${remaining}회`;
    progressPct = Math.min(100, ((workoutCount - 8) / 8) * 100);
  } else {
    progressText = `최종 전직 달성 🎉`;
    progressPct = 100;
  }

  if (compact) {
    return `
      <div class="profile-title-card-compact">
        <div class="compact-emoji">${emoji}</div>
        <div class="compact-info">
          <div class="compact-name">${title} · BMI ${bmi.toFixed(1)}</div>
          <div class="compact-stats">이번 달 ${workoutCount}회 · ${progressText}</div>
          <div class="compact-bar-bg">
            <div class="compact-bar-fill" style="width:${progressPct}%;"></div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="profile-title-card">
      <div class="profile-title-emoji">${emoji}</div>
      <div class="profile-title-name">${title}</div>
      <div class="profile-title-stats">${displayName} · BMI ${bmi.toFixed(1)} · 이번 달 ${workoutCount}회 운동</div>
      <div class="profile-progress-text">${progressText}</div>
      <div class="profile-progress-bar-bg">
        <div class="profile-progress-bar-fill" style="width:${progressPct}%;"></div>
      </div>
    </div>
  `;
}

// ===== 기록 화면 상단 프로필 요약 카드 (압축형) =====
function renderProfileSummaryCard() {
  const container = document.getElementById("history-profile-summary");
  const profile = getProfile();

  if (!profile || !profile.height || !profile.weight) {
    container.innerHTML = `<div class="profile-summary-placeholder"><div class="big">👤</div>탭해서 프로필을 설정해주세요</div>`;
    return;
  }

  const heightM = profile.height / 100;
  const bmi = profile.weight / (heightM * heightM);
  const workoutCount = getMonthlyWorkoutCount();
  const displayName = profile.name ? `${profile.name}의 칭호` : "칭호";

  container.innerHTML = buildTitleCardHTML(bmi, workoutCount, displayName, true);

  if (window.twemoji) {
    twemoji.parse(container, { folder: "svg", ext: ".svg" });
  }
}

// ===== 데이터 백업 (내보내기 / 가져오기) =====
function exportData() {
  const payload = {
    app: "monster-project",
    version: 1,
    exportedAt: new Date().toISOString(),
    logs: getLogs(),
    baseWeights: getBaseWeights(),
    profile: getProfile()
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `새사람프로젝트_백업_${getLocalDateKey()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("백업 파일을 내려받았어요 📤");
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || data.app !== "monster-project") {
        alert("이 앱의 백업 파일이 아니에요.");
        return;
      }
      if (!confirm("현재 데이터를 백업 파일 내용으로 덮어쓸까요? 되돌릴 수 없어요.")) return;

      if (data.logs) localStorage.setItem(STORAGE_KEY, JSON.stringify(data.logs));
      if (data.baseWeights) saveBaseWeights(data.baseWeights);
      if (data.profile) saveProfileData(data.profile);

      renderHistory();
      showToast("데이터 복원 완료 ✓");
      closeProfileModal();
    } catch (err) {
      alert("파일을 읽을 수 없어요. 올바른 백업 파일인지 확인해주세요.");
    }
  };
  reader.readAsText(file);
}

// ===== 프로필 모달 =====
function openProfileModal() {
  const profile = getProfile();
  document.getElementById("profile-name").value = profile ? profile.name : "";
  document.getElementById("profile-height").value = profile ? profile.height : "";
  document.getElementById("profile-weight").value = profile ? profile.weight : "";

  const gender = getGender();
  const goalMode = getGoalMode();
  document.querySelectorAll("#gender-select .segmented-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.gender === gender);
  });
  document.querySelectorAll("#goalmode-select .segmented-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.goalmode === goalMode);
  });

  document.getElementById("profile-modal").classList.add("open");
  renderProfileResultFromInputs();
}

function closeProfileModal() {
  document.getElementById("profile-modal").classList.remove("open");
}

function handleSaveProfile() {
  const name = document.getElementById("profile-name").value.trim();
  const height = parseFloat(document.getElementById("profile-height").value);
  const weight = parseFloat(document.getElementById("profile-weight").value);

  if (!height || !weight || height <= 0 || weight <= 0) {
    alert("키와 몸무게를 정확히 입력해주세요.");
    return;
  }

  const genderBtn = document.querySelector("#gender-select .segmented-btn.active");
  const goalModeBtn = document.querySelector("#goalmode-select .segmented-btn.active");
  const gender = genderBtn ? genderBtn.dataset.gender : "male";
  const goalMode = goalModeBtn ? goalModeBtn.dataset.goalmode : "balance";

  const previousProfile = getProfile();
  const genderChanged = previousProfile && previousProfile.gender && previousProfile.gender !== gender;
  const goalModeChanged = previousProfile && previousProfile.goalMode && previousProfile.goalMode !== goalMode;

  saveProfileData({ name, height, weight, gender, goalMode });
  showToast("프로필 저장 완료");
  renderProfileResultFromInputs();
  renderProfileSummaryCard();
  checkEasterEgg(name);

  if (genderChanged) {
    if (confirm(`성별을 바꾸셨네요. 체중(${weight}kg) 기준으로 ${gender === "female" ? "여성" : "남성"} 평균 기준무게로 다시 맞춰줄까요?\n(직접 설정해둔 기존 값은 덮어써져요)`)) {
      const autoWeights = computeAutoBaseWeights(weight);
      const weights = getBaseWeights();
      Object.assign(weights, autoWeights);
      saveBaseWeights(weights);
      showToast("기준무게 자동 설정 완료 💪");
    }
  } else if (confirm(`체중(${weight}kg) 기준으로 각 운동의 기준무게도 자동으로 맞춰줄까요?\n(직접 설정해둔 기존 값은 덮어써져요)`)) {
    const autoWeights = computeAutoBaseWeights(weight);
    const weights = getBaseWeights();
    Object.assign(weights, autoWeights);
    saveBaseWeights(weights);
    showToast("기준무게 자동 설정 완료 💪");
  }

  if (!editingDateKey && (genderChanged || goalModeChanged)) {
    selectDay(currentDay);
  }
}

function renderProfileResultFromInputs() {
  const name = document.getElementById("profile-name").value.trim();
  const height = parseFloat(document.getElementById("profile-height").value);
  const weight = parseFloat(document.getElementById("profile-weight").value);

  const resultEl = document.getElementById("profile-result");

  if (!height || !weight || height <= 0 || weight <= 0) {
    resultEl.innerHTML = `<div class="profile-empty-hint">키와 몸무게를 입력하면 칭호가 나와</div>`;
    return;
  }

  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);
  const workoutCount = getMonthlyWorkoutCount();
  const displayName = name ? `${name}의 칭호` : "칭호";

  resultEl.innerHTML = buildTitleCardHTML(bmi, workoutCount, displayName) +
    `<div class="profile-credit">아이콘: Twemoji (CC-BY 4.0)</div>`;

  if (window.twemoji) {
    twemoji.parse(resultEl, { folder: "svg", ext: ".svg" });
  }
}

// ===== Tip 모달 =====
function openTipModal() {
  document.getElementById("tip-modal").classList.add("open");
}

function closeTipModal() {
  document.getElementById("tip-modal").classList.remove("open");
}

// ===== 월간 리포트 모달 =====
function openReportModal() {
  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
  document.getElementById("report-title").textContent = `📊 ${calYear}년 ${monthNames[calMonth]} 리포트`;

  const r = generateMonthlyReport(calYear, calMonth);
  const body = document.getElementById("report-body");

  if (r.workoutCount === 0) {
    body.innerHTML = `<div class="report-empty">이번 달 아직 운동 기록이 없어요.</div>`;
  } else {
    const catBars = r.topCategories.map(([cat, sets]) => `
      <div class="report-bar-row">
        <span class="report-bar-label">${cat}</span>
        <div class="report-bar-track"><div class="report-bar-fill" style="width:${Math.round((sets / r.maxCatSets) * 100)}%"></div></div>
        <span class="report-bar-value">${sets}세트</span>
      </div>
    `).join("");

    const improvementLines = r.improvements.length
      ? r.improvements.map(v => `<div class="report-improve-row">💪 ${v.name} — ${v.first}kg → ${v.last}kg <span class="report-improve-delta">(+${(v.last - v.first).toFixed(1)}kg)</span></div>`).join("")
      : `<div class="report-empty-small">이번 달엔 무게가 늘어난 운동이 아직 없어요.</div>`;

    const cardioSection = r.cardioMinutes > 0
      ? `<div class="report-section">
          <div class="report-section-title">🏃 유산소 합계</div>
          <div class="report-cardio-summary">총 ${r.cardioDistance.toFixed(1)}km · ${Math.round(r.cardioMinutes)}분 · 평균 페이스 ${formatPace(r.cardioMinutes, r.cardioDistance)}</div>
        </div>`
      : "";

    body.innerHTML = `
      <div class="report-stat-row">
        <div class="report-stat-cell"><div class="report-stat-num">${r.workoutCount}회</div><div class="report-stat-label">운동</div></div>
        <div class="report-stat-cell"><div class="report-stat-num">${r.restCount}일</div><div class="report-stat-label">휴식</div></div>
        <div class="report-stat-cell"><div class="report-stat-num">${r.completionRate}%</div><div class="report-stat-label">완료율</div></div>
      </div>

      ${r.avgDuration ? `<div class="report-avg-time">평균 세션 시간 ⏱ ${r.avgDuration}분</div>` : ""}

      <div class="report-section">
        <div class="report-section-title">📈 부위별 훈련 볼륨</div>
        ${catBars}
      </div>

      <div class="report-section">
        <div class="report-section-title">🏆 이번 달 무게 향상</div>
        ${improvementLines}
      </div>

      ${cardioSection}
    `;
  }

  document.getElementById("report-modal").classList.add("open");
}

function closeReportModal() {
  document.getElementById("report-modal").classList.remove("open");
}

// ===== 토스트 알림 =====
function showToast(msg) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

init();

// ============================================================
// ===== 운동 가이드 · 내 기록 · 점진적 과부하 제안 (2026-12) =====
// 사진: free-exercise-db (퍼블릭 도메인), 설명: 자체 작성 (exercise-guide.js)
// ============================================================
const BACK_RISK_LABEL = { low: "허리 부담 낮음", mid: "허리 부담 중간", high: "허리 부담 높음" };
let guideAnimTimer = null;

// ---- 근육 지도 SVG (앞/뒤) ----
function buildMuscleMapSVG(primary, secondary) {
  const P = new Set(primary || []), S = new Set(secondary || []);
  const c = k => (P.has(k) ? "mm-p" : (S.has(k) ? "mm-s" : "mm-n"));
  const e = (k, cx, cy, rx, ry) => `<ellipse class="${c(k)}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  const r = (k, x, y, w, h, rr) => `<rect class="${c(k)}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rr}"/>`;
  const poly = (k, pts) => `<polygon class="${c(k)}" points="${pts}"/>`;
  const body = `
    <circle class="mm-body" cx="50" cy="13" r="9"/>
    <rect class="mm-body" x="45" y="20" width="10" height="9" rx="3"/>
    <rect class="mm-body" x="30" y="28" width="40" height="62" rx="10"/>
    <rect class="mm-body" x="33" y="84" width="34" height="20" rx="8"/>
    <rect class="mm-body" x="17" y="31" width="11" height="37" rx="5"/>
    <rect class="mm-body" x="72" y="31" width="11" height="37" rx="5"/>
    <rect class="mm-body" x="14" y="66" width="10" height="32" rx="5"/>
    <rect class="mm-body" x="76" y="66" width="10" height="32" rx="5"/>
    <rect class="mm-body" x="33" y="100" width="15" height="52" rx="7"/>
    <rect class="mm-body" x="52" y="100" width="15" height="52" rx="7"/>
    <rect class="mm-body" x="35" y="150" width="12" height="44" rx="6"/>
    <rect class="mm-body" x="53" y="150" width="12" height="44" rx="6"/>`;
  const front = body +
    e("sdelt", 22, 38, 4, 7) + e("sdelt", 78, 38, 4, 7) +
    e("fdelt", 30, 35, 6, 7) + e("fdelt", 70, 35, 6, 7) +
    r("chest", 32, 36, 17, 16, 5) + r("chest", 51, 36, 17, 16, 5) +
    e("biceps", 22, 53, 4.5, 11) + e("biceps", 78, 53, 4.5, 11) +
    e("forearm", 19, 81, 4, 13) + e("forearm", 81, 81, 4, 13) +
    e("oblique", 36, 69, 4, 12) + e("oblique", 64, 69, 4, 12) +
    r("abs", 43, 55, 14, 33, 4) +
    e("quads", 40, 123, 7, 21) + e("quads", 60, 123, 7, 21) +
    e("adductor", 47.5, 111, 2.5, 10) + e("adductor", 52.5, 111, 2.5, 10) +
    e("calves", 41, 169, 5, 14) + e("calves", 59, 169, 5, 14);
  const back = body +
    poly("traps", "50,21 36,32 50,49 64,32") +
    e("sdelt", 22, 38, 4, 7) + e("sdelt", 78, 38, 4, 7) +
    e("rdelt", 30, 36, 6, 7) + e("rdelt", 70, 36, 6, 7) +
    poly("lats", "33,41 48,47 47,75 36,67") + poly("lats", "67,41 52,47 53,75 64,67") +
    r("lowback", 44, 70, 12, 18, 4) +
    e("triceps", 22, 53, 4.5, 11) + e("triceps", 78, 53, 4.5, 11) +
    e("forearm", 19, 81, 4, 13) + e("forearm", 81, 81, 4, 13) +
    e("glutes", 42, 96, 8, 10) + e("glutes", 58, 96, 8, 10) +
    e("hams", 40, 129, 6.5, 17) + e("hams", 60, 129, 6.5, 17) +
    e("calves", 41, 167, 5.5, 14) + e("calves", 59, 167, 5.5, 14);
  return `<svg class="muscle-map" viewBox="0 0 215 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="자극 부위">
    <g>${front}</g><g transform="translate(115,0)">${back}</g>
    <text x="50" y="208" class="mm-label">앞</text><text x="165" y="208" class="mm-label">뒤</text>
  </svg>`;
}

// ---- 기록 분석 ----
function parseRepNumber(r) {
  const n = parseFloat(String(r === undefined || r === null ? "" : r).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

// Epley 공식 (반복 15회 초과는 오차가 커서 15회로 캡)
function estimate1RM(weight, reps) {
  const w = parseFloat(weight), r = parseRepNumber(reps);
  if (!(w > 0) || !(r > 0)) return 0;
  if (r === 1) return w;
  return w * (1 + Math.min(r, 15) / 30);
}

function getExerciseHistory(name) {
  const logs = getLogs();
  return Object.keys(logs).sort().map(dateKey => {
    const entry = logs[dateKey];
    if (!entry || entry.day === "rest" || !Array.isArray(entry.exercises)) return null;
    const ex = entry.exercises.find(e => e.name === name);
    if (!ex) return null;
    if (ex.cardio) return { date: dateKey, cardio: ex.cardio };
    const sets = Array.isArray(ex.sets) ? ex.sets : [];
    if (sets.length === 0) return null;
    let topWeight = 0, bestE1RM = 0, volume = 0;
    sets.forEach(s => {
      const w = parseFloat(s.weight) || 0, r = parseRepNumber(s.reps);
      topWeight = Math.max(topWeight, w);
      bestE1RM = Math.max(bestE1RM, estimate1RM(w, r));
      volume += w * r;
    });
    return { date: dateKey, sets, topWeight, bestE1RM, volume };
  }).filter(Boolean);
}

// ---- 점진적 과부하 제안 (더블 프로그레션: 반복수 상한을 다 채우면 무게 ↑) ----
function parseRepRange(target) {
  const m = String(target || "").match(/x\s*(\d+)(?:\s*~\s*(\d+))?\s*회/);
  if (!m) return null;
  const min = parseInt(m[1], 10), max = m[2] ? parseInt(m[2], 10) : min;
  return { min, max };
}

function getWeightIncrement(name) {
  if (/레터럴|리어 델트|컨센트레이션|컬 21s|프론트 레이즈|플라이|킥백/.test(name)) return 1;
  if (/레그프레스/.test(name)) return 5;
  if (/바벨|헥스바|데드리프트|스쿼트|힙 쓰러스트/.test(name)) return 2.5;
  if (/덤벨|케틀벨/.test(name)) return 2;
  return 2.5;
}

function getProgressionSuggestion(name, target) {
  if (currentMode === "bodyweight" || isCardioDistanceExercise(name)) return null;
  const range = parseRepRange(target);
  if (!range) return null;
  const todayKey = getLocalDateKey();
  const hist = getExerciseHistory(name).filter(h => h.date !== todayKey && !h.cardio);
  const last = hist[hist.length - 1];
  if (!last || !(last.topWeight > 0)) return null;

  const top = last.topWeight;
  const workingReps = last.sets.filter(s => (parseFloat(s.weight) || 0) === top).map(s => parseRepNumber(s.reps)).filter(r => r > 0);
  if (workingReps.length === 0) return null;

  const targetSets = parseTargetSetCount(target) || workingReps.length;
  const guide = typeof getExerciseGuide === "function" ? getExerciseGuide(name) : null;
  const backWarn = guide && guide.back === "high" ? " 자세가 조금이라도 흔들리면 올리지 마세요." : "";

  if (workingReps.length >= targetSets && workingReps.every(r => r >= range.max)) {
    const inc = getWeightIncrement(name);
    const next = Math.round((top + inc) * 10) / 10;
    return { type: "up", weight: next, short: `${next}kg (+${inc})`,
      text: `지난번 ${top}kg로 ${targetSets}세트 모두 ${range.max}회를 채웠어요. 오늘은 ${next}kg에 도전해보세요.${backWarn}` };
  }
  if (workingReps.some(r => r < range.min)) {
    return { type: "hold", weight: top, short: `${top}kg 유지 · 반복수 채우기`,
      text: `지난번 ${top}kg에서 ${range.min}회를 못 채운 세트가 있어요. 같은 무게로 반복수부터 채워요.` };
  }
  return { type: "reps", weight: top, short: `${top}kg 유지 · 세트당 +1~2회`,
    text: `${top}kg는 그대로 두고 세트마다 1~2회씩 더 해보세요. 모든 세트가 ${range.max}회가 되면 무게를 올려요.` };
}

function buildSuggestionEl(sug, currentWeight, onApply) {
  const wrap = document.createElement("div");
  wrap.className = "suggest-line suggest-" + sug.type;
  const txt = document.createElement("span");
  txt.textContent = `🎯 오늘 제안 · ${sug.short}`;
  wrap.appendChild(txt);
  if (parseFloat(currentWeight) !== sug.weight) {
    const btn = document.createElement("button");
    btn.className = "suggest-apply-btn";
    btn.textContent = "적용";
    btn.addEventListener("click", (e) => { e.stopPropagation(); onApply(sug.weight); });
    wrap.appendChild(btn);
  }
  return wrap;
}

function buildInfoButton(name) {
  const btn = document.createElement("button");
  btn.className = "info-btn";
  btn.setAttribute("aria-label", `${name} 운동 가이드`);
  btn.textContent = "i";
  btn.addEventListener("click", (e) => { e.stopPropagation(); openGuideModal(name); });
  return btn;
}

// ---- 가이드 시트 ----
function buildSparkline(values) {
  if (values.length < 2) return "";
  const W = 280, H = 56, pad = 6;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = pad + (i * (W - pad * 2)) / (values.length - 1);
    const y = H - pad - ((v - min) / span) * (H - pad * 2);
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  });
  const last = pts[pts.length - 1];
  return `<svg class="sparkline" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="3.5" fill="currentColor"/>
  </svg>`;
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function buildGuideHistoryHTML(name) {
  const hist = getExerciseHistory(name);
  if (hist.length === 0) {
    return `<div class="guide-empty">아직 기록이 없어요. 첫 기록을 남기면 여기서 성장 그래프를 볼 수 있어요.</div>`;
  }
  const recent = hist.slice(-5).reverse();
  const md = d => d.slice(5).replace("-", "/");

  if (isCardioDistanceExercise(name)) {
    const rows = recent.filter(h => h.cardio).map(h =>
      `<div class="guide-hist-row"><span>${md(h.date)}</span><span>${h.cardio.distanceKm}km · ${h.cardio.durationMin}분 · ${formatPace(h.cardio.durationMin, h.cardio.distanceKm)}</span></div>`).join("");
    return `<div class="guide-hist-list">${rows}</div>`;
  }

  const strength = hist.filter(h => !h.cardio);
  const prWeight = Math.max(...strength.map(h => h.topWeight));
  const bestE1RM = Math.max(...strength.map(h => h.bestE1RM));
  const e1rmSeries = strength.slice(-12).map(h => h.bestE1RM).filter(v => v > 0);
  const first = strength[0], lastS = strength[strength.length - 1];
  const delta = first && lastS && strength.length > 1 ? Math.round((lastS.bestE1RM - first.bestE1RM) * 10) / 10 : null;

  const rows = recent.filter(h => !h.cardio).map(h =>
    `<div class="guide-hist-row"><span>${md(h.date)}</span><span>${escapeHTML(formatSetsDetail(h.sets))}</span></div>`).join("");

  return `
    <div class="guide-stats">
      <div class="guide-stat"><div class="gs-num">${prWeight || "-"}<small>kg</small></div><div class="gs-label">최고 무게</div></div>
      <div class="guide-stat"><div class="gs-num">${bestE1RM ? Math.round(bestE1RM) : "-"}<small>kg</small></div><div class="gs-label">추정 1RM</div></div>
      <div class="guide-stat"><div class="gs-num">${strength.length}<small>회</small></div><div class="gs-label">기록</div></div>
    </div>
    ${e1rmSeries.length >= 2 ? `<div class="guide-spark-wrap">${buildSparkline(e1rmSeries)}<div class="guide-spark-cap">추정 1RM 추이 (최근 ${e1rmSeries.length}회)${delta !== null ? ` · 처음 대비 ${delta >= 0 ? "+" : ""}${delta}kg` : ""}</div></div>` : ""}
    <div class="guide-hist-list">${rows}</div>
    <div class="guide-footnote">추정 1RM은 무게와 반복수로 계산한 참고값이에요. 실제로 1회 최대 무게를 시도할 필요는 없어요.</div>`;
}

function openGuideModal(name) {
  const g = typeof getExerciseGuide === "function" ? getExerciseGuide(name) : null;
  const master = MASTER_EXERCISES.find(e => e.name === name) || BODYWEIGHT_MASTER_EXERCISES.find(e => e.name === name);
  const titleEl = document.getElementById("guide-title");
  const body = document.getElementById("guide-body");
  titleEl.textContent = name;

  let html = "";
  const tags = [];
  if (master) tags.push(`<span class="guide-tag">${master.category}</span>`);
  if (g) tags.push(`<span class="guide-tag back-${g.back}">${BACK_RISK_LABEL[g.back]}</span>`);
  if (tags.length) html += `<div class="guide-tags">${tags.join("")}</div>`;
  if (master && master.note) html += `<div class="guide-note">${escapeHTML(master.note)}</div>`;

  if (g && g.img) {
    html += `
      <div class="guide-media" id="guide-media">
        <img src="images/ex/${g.img}-0.jpg" data-fallback="${g.img}-0.jpg" alt="${escapeHTML(name)} 시작 자세" class="gm-img gm-start">
        <img src="images/ex/${g.img}-1.jpg" data-fallback="${g.img}-1.jpg" alt="${escapeHTML(name)} 끝 자세" class="gm-img gm-end">
        <div class="gm-badge" id="gm-badge">시작 자세</div>
        <div class="gm-hint">탭하면 멈춤</div>
      </div>`;
  }

  if (g) {
    const chips = [
      ...g.primary.map(k => `<span class="mchip mchip-p">${MUSCLE_LABELS[k]}</span>`),
      ...g.secondary.map(k => `<span class="mchip mchip-s">${MUSCLE_LABELS[k]}</span>`)
    ].join("");
    html += `
      <div class="guide-section">
        <div class="guide-h">자극 부위</div>
        <div class="guide-muscle-row">
          ${buildMuscleMapSVG(g.primary, g.secondary)}
          <div class="guide-muscle-legend">
            <div class="mchips">${chips}</div>
            <div class="mlegend"><i class="ml-p"></i>주동근 <i class="ml-s"></i>보조근</div>
          </div>
        </div>
      </div>
      <div class="guide-section">
        <div class="guide-h">수행 방법</div>
        <ol class="guide-steps">${g.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ol>
      </div>
      <div class="guide-section guide-two">
        <div><div class="guide-h ok">✓ 핵심 포인트</div><ul class="guide-list">${g.cues.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ul></div>
        <div><div class="guide-h ng">✕ 흔한 실수</div><ul class="guide-list">${g.mistakes.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ul></div>
      </div>`;
    if (g.backNote) {
      html += `<div class="guide-back-note back-${g.back}">🛡️ ${escapeHTML(g.backNote)}</div>`;
    }
  } else {
    html += `<div class="guide-empty">이 운동은 아직 자세한 가이드가 없어요. 아래 영상 검색을 이용해주세요.</div>`;
  }

  html += `<a class="guide-video-btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + " 자세")}" target="_blank" rel="noopener">▶ 유튜브에서 자세 영상 보기</a>`;

  const exInList = currentExercises.find(e => e.name === name);
  const sug = exInList ? getProgressionSuggestion(name, exInList.target) : null;
  html += `<div class="guide-section"><div class="guide-h">내 기록</div>
    ${sug ? `<div class="guide-suggest suggest-${sug.type}">🎯 ${escapeHTML(sug.text)}</div>` : ""}
    ${buildGuideHistoryHTML(name)}</div>`;

  if (g && g.img) html += `<div class="guide-credit">사진: free-exercise-db (퍼블릭 도메인)</div>`;

  body.innerHTML = html;
  // 사진 경로: images/ex/ 폴더 → 없으면 저장소 맨 위(루트) → 그래도 없으면 사진 영역 숨김
  body.querySelectorAll(".gm-img").forEach(img => {
    img.addEventListener("error", () => {
      if (img.dataset.fallback && !img.dataset.triedRoot) {
        img.dataset.triedRoot = "1";
        img.src = img.dataset.fallback;
      } else {
        const media = document.getElementById("guide-media");
        if (media) media.style.display = "none";
      }
    });
  });
  document.getElementById("guide-modal").classList.add("open");
  body.scrollTop = 0;
  startGuideAnimation();
}

function startGuideAnimation() {
  stopGuideAnimation();
  const media = document.getElementById("guide-media");
  if (!media) return;
  const badge = document.getElementById("gm-badge");
  let paused = false;
  const flip = () => {
    media.classList.toggle("show-end");
    if (badge) badge.textContent = media.classList.contains("show-end") ? "끝 자세" : "시작 자세";
  };
  guideAnimTimer = setInterval(() => { if (!paused) flip(); }, 1400);
  media.addEventListener("click", () => {
    paused = !paused;
    media.classList.toggle("paused", paused);
    if (paused) flip();
  });
}

function stopGuideAnimation() {
  if (guideAnimTimer) { clearInterval(guideAnimTimer); guideAnimTimer = null; }
}

function closeGuideModal() {
  stopGuideAnimation();
  document.getElementById("guide-modal").classList.remove("open");
}

function initGuideModal() {
  document.getElementById("close-guide-btn").addEventListener("click", closeGuideModal);
  document.getElementById("guide-modal").addEventListener("click", (e) => {
    if (e.target.id === "guide-modal") closeGuideModal();
  });
}
