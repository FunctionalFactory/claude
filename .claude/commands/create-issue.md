## Phase 1: 이슈 분류 및 기본 정보

### 1.1 이슈 유형 식별

다음 중 해당하는 이슈 유형을 선택하세요:

- [ ] 🐛 **Bug Report** - 버그 신고
- [ ] ✨ **Feature Request** - 새 기능 요청
- [ ] 🔧 **Enhancement** - 기존 기능 개선
- [ ] 📚 **Documentation** - 문서 관련
- [ ] 🧹 **Refactoring** - 코드 리팩토링
- [ ] ⚡ **Performance** - 성능 개선
- [ ] 🔒 **Security** - 보안 이슈
- [ ] 🎨 **UI/UX** - 사용자 인터페이스
- [ ] 🏗️ **Infrastructure** - 인프라/배포
- [ ] ❓ **Question** - 질문/토론

**선택된 유형**: ******\_\_\_******

### 1.2 우선순위 및 심각도

- **우선순위**: 🔴 Critical | 🟠 High | 🟡 Medium | 🟢 Low
- **심각도** (버그인 경우): 🚨 Blocker | 🔥 Major | ⚠️ Minor | 📝 Trivial
- **긴급성**: 🏃 Urgent | ⏰ Soon | 📅 Eventually

### 1.3 영향 범위

- **영향받는 사용자**: All users | Specific user group | Developers only
- **영향받는 기능**: ******\_\_\_******
- **영향받는 플랫폼**: Web | Mobile | Desktop | API | All

## Phase 2: 이슈 내용 구성

### 2.1 제목 생성

**원칙**:

- 50자 이내 권장
- 명확하고 구체적
- 동작이나 결과 중심으로 기술
- 이슈 유형을 나타내는 이모지 포함

**생성된 제목**:
[이슈유형 이모지] 간결하고 명확한 제목

### 2.2 설명 섹션 구성

#### A. Bug Report 템플릿

```markdown
## 🐛 Bug Description

<!-- 버그에 대한 명확하고 간결한 설명 -->

## 🔄 Steps to Reproduce

1.
2.
3.

## ✅ Expected Behavior

<!-- 예상되는 올바른 동작 -->

## ❌ Actual Behavior

<!-- 실제 발생하는 문제 -->

## 📱 Environment

- **OS**:
- **Browser**:
- **Version**:
- **Device**:

## 📸 Screenshots/Videos

<!-- 가능하다면 스크린샷이나 비디오 첨부 -->

## 🧩 Additional Context

<!-- 추가 정보, 로그, 에러 메시지 등 -->

B. Feature Request 템플릿

## ✨ Feature Description

<!-- 요청하는 기능에 대한 명확한 설명 -->

## 🎯 Problem Statement

<!-- 이 기능이 해결하고자 하는 문제 -->

## 💡 Proposed Solution

<!-- 제안하는 해결 방법 -->

## 🔄 User Stories

- As a [user type], I want [functionality] so that [benefit]
- As a [user type], I want [functionality] so that [benefit]

## 🎨 Mockups/Wireframes

<!-- UI가 관련된 경우 목업이나 와이어프레임 -->

## ✅ Acceptance Criteria

- [ ] Criteria 1
- [ ] Criteria 2
- [ ] Criteria 3

## 🔍 Alternative Solutions

<!-- 고려해본 다른 방법들 -->

## 📊 Impact Assessment

- **User Impact**: High | Medium | Low
- **Technical Complexity**: High | Medium | Low
- **Business Value**: High | Medium | Low

C. Enhancement 템플릿

## 🔧 Current Behavior

<!-- 현재 동작 방식 -->

## 🎯 Desired Improvement

<!-- 개선하고자 하는 내용 -->

## 💪 Benefits

- Benefit 1
- Benefit 2
- Benefit 3

## 📋 Tasks

- [ ] Task 1
- [ ] Task 2
- [ ] Task 3

## 🧪 Testing Considerations

<!-- 테스트 시 고려사항 -->

2.3 라벨 및 메타데이터

2.3.1 필수 라벨

유형별 라벨:

- bug / feature / enhancement / documentation 등

우선순위 라벨:

- priority: critical / priority: high / priority: medium / priority: low

상태 라벨:

- status: needs-triage / status: in-progress / status: blocked

  2.3.2 선택적 라벨

기술 스택:

- frontend / backend / database / api / mobile

난이도:

- good first issue / help wanted / hard

영역별:

- ui/ux / performance / security / accessibility

  2.4 담당자 및 마일스톤

- 담당자 제안: @username (알려진 경우)
- 연관 마일스톤: v1.0, Sprint 23 등
- 프로젝트 연결: 해당 프로젝트 보드

Phase 3: 품질 검증

3.1 완성도 체크리스트

- 제목이 명확하고 구체적인가?
- 문제나 요청이 충분히 설명되었는가?
- 재현 단계가 명확한가? (버그인 경우)
- 수용 기준이 명확한가? (기능 요청인 경우)
- 적절한 라벨이 선택되었는가?
- 스크린샷이나 예시가 필요하다면 포함되었는가?

  3.2 커뮤니케이션 품질

- 톤이 건설적이고 전문적인가?
- 기술적 세부사항이 적절한 수준인가?
- 비개발자도 이해할 수 있게 설명되었는가?

Phase 4: 최종 이슈 생성

4.1 GitHub CLI 명령어 (선택사항)

gh issue create \
 --title "제목" \
 --body-file issue-body.md \
 --label "bug,priority:high" \
 --assignee username \
 --milestone "v1.0"

4.2 웹 인터페이스용 최종 포맷

<!-- 최종 이슈 내용을 여기에 완성된 형태로 작성 -->

**Title**:
**Labels**:
**Assignees**:
**Milestone**:

**Body**:
[위에서 구성한 템플릿 기반 내용]

Phase 5: 후속 작업

5.1 이슈 생성 후 액션

- 관련 팀원들에게 알림
- 프로젝트 보드에 추가
- 연관 이슈들과 링크 설정
- 초기 코멘트로 추가 컨텍스트 제공

  5.2 추적 및 관리

- 이슈 번호 기록: #\_\_\_
- 알림 설정 확인
- 관련 PR 연결 준비
```
