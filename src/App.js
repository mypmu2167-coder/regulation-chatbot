import { useState, useRef, useEffect } from "react";

const rulesData = [
  { id: "ORG-001", category1: "조직관리", category2: "정관", hierarchy: "정관", title: "정관", content: "제1조(목적) 이 정관은 회사의 설립 목적, 명칭, 사업의 종류, 본점의 소재지 및 설립에 관한 사항을 정함을 목적으로 한다. 제2조(명칭) 이 회사는 ○○주식회사라 한다. 제3조(목적) 회사는 다음 각 호의 사업을 영위함을 목적으로 한다. 제4조(이사회) 이사회는 법령 및 정관에 정하는 사항, 주주총회로부터 위임받은 사항과 회사의 경영에 관한 중요 사항을 결의한다.", keywords: ["정관", "설립", "이사회", "주주총회", "목적", "명칭", "사업"] },
  { id: "ORG-002", category1: "조직관리", category2: "조직관리규정", hierarchy: "규정", title: "조직관리규정", content: "제1조(목적) 이 규정은 회사의 조직 구성 및 운영에 관한 기본적인 사항을 정함을 목적으로 한다. 제2조(조직 구성) 회사의 조직은 본부, 부서, 팀으로 구성한다. 제3조(부서 설치) 부서의 설치 및 폐지는 대표이사의 승인을 받아야 한다. 제4조(직제) 각 부서는 부서장을 두며, 필요에 따라 팀장을 둘 수 있다.", keywords: ["조직", "부서", "팀", "직제", "본부", "설치", "구성"] },
  { id: "ORG-003", category1: "조직관리", category2: "이사회운영규칙", hierarchy: "규칙", title: "이사회운영규칙", content: "제1조(목적) 이 규칙은 이사회의 운영에 관한 세부적인 사항을 정함을 목적으로 한다. 제2조(이사회 소집) 이사회는 대표이사가 필요하다고 인정할 때 소집한다. 제3조(의결정족수) 이사회의 결의는 이사 과반수의 출석과 출석이사 과반수로 한다. 제4조(의사록) 이사회의 의사에 관하여는 의사록을 작성하여야 한다.", keywords: ["이사회", "소집", "의결", "의사록", "정족수", "결의"] },
  { id: "HR-001", category1: "인사보수", category2: "인사관리규정", hierarchy: "규정", title: "인사관리규정", content: "제1조(목적) 이 규정은 직원의 채용, 배치, 승진, 전보 등 인사관리에 관한 기본적인 사항을 규정함을 목적으로 한다. 제2조(채용) 직원 채용은 공개 경쟁 채용을 원칙으로 한다. 제3조(수습) 신규 채용 직원은 3개월의 수습 기간을 둔다. 제4조(승진) 승진은 근무성적, 교육훈련성적, 경력, 자격 등을 종합적으로 고려하여 결정한다.", keywords: ["채용", "승진", "전보", "인사", "수습", "경력", "배치"] },
  { id: "HR-002", category1: "인사보수", category2: "보수규정", hierarchy: "규정", title: "보수규정", content: "제1조(목적) 이 규정은 직원의 보수에 관한 사항을 규정함을 목적으로 한다. 제2조(보수의 구성) 보수는 기본급, 각종 수당으로 구성한다. 제3조(기본급) 기본급은 직급 및 호봉에 따라 지급한다. 제4조(수당) 직책수당, 시간외근무수당, 야간근무수당, 휴일근무수당을 지급할 수 있다. 제5조(성과급) 경영 목표 달성도에 따라 성과급을 지급할 수 있다.", keywords: ["보수", "급여", "기본급", "수당", "성과급", "호봉", "직급"] },
  { id: "HR-003", category1: "인사보수", category2: "퇴직급여규정", hierarchy: "규정", title: "퇴직급여규정", content: "제1조(목적) 이 규정은 직원의 퇴직급여 지급에 관한 사항을 정함을 목적으로 한다. 제2조(적용범위) 1년 이상 근속한 직원에게 적용한다. 제3조(퇴직금 산정) 퇴직금은 계속근로기간 1년에 대하여 30일분의 평균임금을 지급한다. 제4조(지급시기) 퇴직금은 퇴직일로부터 14일 이내에 지급한다.", keywords: ["퇴직", "퇴직금", "퇴직급여", "근속", "평균임금", "지급"] },
  { id: "HR-004", category1: "인사보수", category2: "교육훈련규정", hierarchy: "규정", title: "교육훈련규정", content: "제1조(목적) 이 규정은 직원의 능력 개발 및 자질 향상을 위한 교육훈련에 관한 사항을 정함을 목적으로 한다. 제2조(교육의 종류) 교육훈련은 신규직원교육, 직무교육, 계층교육, 위탁교육으로 구분한다. 제3조(교육비 지원) 회사는 업무 관련 교육비를 지원할 수 있다.", keywords: ["교육", "훈련", "교육비", "역량", "직무교육", "연수"] },
  { id: "EMP-001", category1: "직원복무", category2: "복무규정", hierarchy: "규정", title: "복무규정", content: "제1조(목적) 이 규정은 직원의 복무에 관한 기본적인 사항을 정함을 목적으로 한다. 제2조(근무시간) 정규 근무시간은 오전 9시부터 오후 6시까지로 하며, 1시간의 휴게시간을 포함한다. 제3조(출퇴근) 직원은 정해진 시간에 출퇴근하여야 하며, 출퇴근 기록을 유지한다. 제4조(복장) 직원은 단정하고 업무에 적합한 복장을 착용하여야 한다.", keywords: ["복무", "근무시간", "출퇴근", "근태", "복장", "출근", "퇴근"] },
  { id: "EMP-002", category1: "직원복무", category2: "휴가규칙", hierarchy: "규칙", title: "휴가규칙", content: "제1조(목적) 이 규칙은 직원의 휴가에 관한 세부적인 사항을 정함을 목적으로 한다. 제2조(연차휴가) 1년간 80% 이상 출근한 직원에게 15일의 연차유급휴가를 부여한다. 3년 이상 계속 근무한 직원에게는 최초 1년을 초과하는 계속 근무연수 매 2년에 대하여 1일을 가산한다. 제3조(병가) 질병이나 부상으로 인하여 직무를 수행하기 어려운 경우 연 60일 이내의 병가를 허가할 수 있다. 제4조(특별휴가) 결혼, 출산, 사망 등의 경우 특별휴가를 부여한다.", keywords: ["연차", "휴가", "병가", "특별휴가", "연차휴가", "유급", "출산휴가", "육아휴직"] },
  { id: "EMP-003", category1: "직원복무", category2: "출장규칙", hierarchy: "규칙", title: "출장규칙", content: "제1조(목적) 이 규칙은 직원의 국내외 출장에 관한 사항을 정함을 목적으로 한다. 제2조(출장 신청) 출장은 출장 전일까지 출장신청서를 제출하여 승인을 받아야 한다. 제3조(출장비) 출장비는 교통비, 숙박비, 일비로 구성하며 사규에서 정한 기준에 따라 지급한다. 제4조(출장보고) 출장 후 5일 이내에 출장 결과를 보고하여야 한다.", keywords: ["출장", "출장비", "교통비", "숙박비", "출장신청", "국외출장"] },
  { id: "EMP-004", category1: "직원복무", category2: "복리후생규칙", hierarchy: "규칙", title: "복리후생규칙", content: "제1조(목적) 이 규칙은 직원의 복리후생에 관한 사항을 정함을 목적으로 한다. 제2조(건강검진) 회사는 연 1회 정기 건강검진을 실시한다. 제3조(경조금) 결혼, 출산, 사망 등 경조사에 경조금을 지급한다. 제4조(동호회) 회사는 직원 동호회 활동을 지원할 수 있다. 제5조(명절선물) 추석, 설날에 명절선물을 지급한다.", keywords: ["복리후생", "건강검진", "경조금", "동호회", "명절", "복지"] },
  { id: "ACC-001", category1: "회계관리", category2: "회계규정", hierarchy: "규정", title: "회계규정", content: "제1조(목적) 이 규정은 회사의 회계처리 및 재무관리에 관한 기본적인 사항을 정함을 목적으로 한다. 제2조(회계연도) 회사의 회계연도는 매년 1월 1일부터 12월 31일까지로 한다. 제3조(예산편성) 각 부서는 매년 11월 말까지 다음 연도 사업계획 및 예산을 제출하여야 한다. 제4조(지출결의) 모든 지출은 지출결의서에 의하여야 한다.", keywords: ["회계", "예산", "결산", "지출", "회계연도", "재무", "예산편성"] },
  { id: "ACC-002", category1: "회계관리", category2: "자금관리규칙", hierarchy: "규칙", title: "자금관리규칙", content: "제1조(목적) 이 규칙은 자금의 수입, 지출 및 관리에 관한 세부적인 사항을 정함을 목적으로 한다. 제2조(현금관리) 현금은 금융기관에 예치함을 원칙으로 하며, 소액현금은 일정 한도 내에서 보관할 수 있다. 제3조(지출 결재) 지출은 금액 규모에 따라 팀장, 부서장, 대표이사의 결재를 받아야 한다.", keywords: ["자금", "현금", "지출", "결재", "예산집행", "비용처리"] },
  { id: "ACC-003", category1: "회계관리", category2: "고정자산관리규칙", hierarchy: "규칙", title: "고정자산관리규칙", content: "제1조(목적) 이 규칙은 회사 고정자산의 취득, 유지, 처분에 관한 사항을 정함을 목적으로 한다. 제2조(자산 등록) 취득한 고정자산은 즉시 자산대장에 등록하여야 한다. 제3조(감가상각) 고정자산은 세법에서 정한 방법에 따라 감가상각을 실시한다.", keywords: ["자산", "고정자산", "감가상각", "비품", "차량", "자산관리"] },
  { id: "AUD-001", category1: "감사", category2: "감사규정", hierarchy: "규정", title: "감사규정", content: "제1조(목적) 이 규정은 회사의 감사 업무 수행에 관한 사항을 정함을 목적으로 한다. 제2조(감사의 종류) 감사는 종합감사, 부문감사, 특별감사로 구분한다. 제3조(감사 계획) 감사팀은 연초에 연간 감사계획을 수립하여 대표이사의 승인을 받아야 한다. 제4조(감사결과 처리) 감사결과는 감사보고서로 작성하여 대표이사에게 보고하여야 한다.", keywords: ["감사", "내부감사", "감사계획", "감사보고서", "부정", "컴플라이언스"] },
  { id: "AUD-002", category1: "감사", category2: "내부통제규칙", hierarchy: "규칙", title: "내부통제규칙", content: "제1조(목적) 이 규칙은 내부통제 체계의 구축 및 운영에 관한 사항을 정함을 목적으로 한다. 제2조(내부통제의 구성요소) 내부통제는 통제환경, 위험평가, 통제활동, 정보 및 의사소통, 모니터링으로 구성된다. 제3조(부서별 책임) 각 부서장은 소관 업무에 대한 내부통제 활동을 수행하여야 한다.", keywords: ["내부통제", "리스크", "컴플라이언스", "통제", "위험관리"] },
  { id: "OFC-001", category1: "사무기타", category2: "문서관리규정", hierarchy: "규정", title: "문서관리규정", content: "제1조(목적) 이 규정은 회사 문서의 작성, 관리, 보존 및 폐기에 관한 기본적인 사항을 정함을 목적으로 한다. 제2조(문서의 분류) 문서는 기밀문서, 대외비문서, 일반문서로 분류한다. 제3조(보존기간) 문서의 보존기간은 영구, 30년, 10년, 5년, 3년, 1년으로 구분한다. 제4조(전자문서) 전자문서는 종이문서와 동일한 효력을 가진다.", keywords: ["문서", "문서관리", "보존", "기밀", "공문서", "전자문서", "문서보안"] },
  { id: "OFC-002", category1: "사무기타", category2: "정보보안규정", hierarchy: "규정", title: "정보보안규정", content: "제1조(목적) 이 규정은 회사의 정보자산을 보호하기 위한 정보보안에 관한 기본적인 사항을 정함을 목적으로 한다. 제2조(정보보안 조직) 정보보안 최고책임자(CISO)를 지정하고 정보보안팀을 운영한다. 제3조(개인정보 보호) 개인정보는 수집 목적 내에서만 이용하여야 하며, 동의 없이 제3자에게 제공할 수 없다. 제4조(보안사고 대응) 보안사고 발생 시 즉시 정보보안팀에 신고하여야 한다.", keywords: ["정보보안", "개인정보", "보안", "해킹", "데이터보호", "비밀번호", "보안사고"] },
  { id: "OFC-003", category1: "사무기타", category2: "차량관리규칙", hierarchy: "규칙", title: "차량관리규칙", content: "제1조(목적) 이 규칙은 업무용 차량의 관리 및 운용에 관한 사항을 정함을 목적으로 한다. 제2조(차량 사용) 업무용 차량은 업무 목적에 한하여 사용하여야 한다. 제3조(운전자 자격) 업무용 차량을 운전하려면 유효한 운전면허증을 소지하여야 한다.", keywords: ["차량", "업무용차량", "운전", "차량관리", "유류비"] },
];

const categories = {
  "조직관리": ["정관", "조직관리규정", "이사회운영규칙"],
  "인사보수": ["인사관리규정", "보수규정", "퇴직급여규정", "교육훈련규정"],
  "직원복무": ["복무규정", "휴가규칙", "출장규칙", "복리후생규칙"],
  "회계관리": ["회계규정", "자금관리규칙", "고정자산관리규칙"],
  "감사": ["감사규정", "내부통제규칙"],
  "사무기타": ["문서관리규정", "정보보안규정", "차량관리규칙"],
};

const categoryColors = {
  "조직관리": { accent: "#4a9eff" },
  "인사보수": { accent: "#4adf9a" },
  "직원복무": { accent: "#ff9a4a" },
  "회계관리": { accent: "#c94aff" },
  "감사": { accent: "#ff4a7a" },
  "사무기타": { accent: "#9adf4a" },
};

const hierarchyBadge = {
  "정관": { color: "#dc2626", bg: "#fee2e2" },
  "규정": { color: "#d97706", bg: "#fef3c7" },
  "규칙": { color: "#2563eb", bg: "#dbeafe" },
  "지침": { color: "#7c3aed", bg: "#ede9fe" },
};

function searchRules(query) {
  if (!query.trim()) return [];
  const tokens = query.toLowerCase().replace(/[?？]/g, "").split(/\s+/);
  return rulesData
    .map((rule) => {
      let score = 0;
      const searchText = `${rule.title} ${rule.content} ${rule.keywords.join(" ")}`.toLowerCase();
      tokens.forEach((token) => {
        if (token.length < 1) return;
        if (rule.title.toLowerCase().includes(token)) score += 5;
        rule.keywords.forEach((kw) => { if (kw.includes(token) || token.includes(kw)) score += 4; });
        const freq = (searchText.match(new RegExp(token, "g")) || []).length;
        score += freq;
        if (rule.category1.includes(token)) score += 3;
        if (rule.category2.includes(token)) score += 3;
      });
      return { ...rule, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

export default function App() {
  const [activeView, setActiveView] = useState("chat");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "안녕하세요! 사내 제규정 검색 어시스턴트입니다.\n연차 신청 방법, 출장비 처리, 보수 체계 등 궁금한 내용을 자유롭게 질문해 주세요.",
      results: [],
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [expandedCats, setExpandedCats] = useState({ "인사보수": true });
  const [selectedRule, setSelectedRule] = useState(null);
  const [queryLogs, setQueryLogs] = useState([]);
  const [filterCat, setFilterCat] = useState("전체");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    const query = input;
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const results = searchRules(query);
      let reply = "";
      if (results.length === 0) {
        reply = `"${query}"에 해당하는 규정을 찾지 못했습니다.\n\n좌측 카테고리에서 직접 탐색하시거나, 다른 키워드로 검색해 보세요.\n예: 연차, 출장비, 퇴직금, 보안 등`;
      } else {
        reply = `총 ${results.length}개의 관련 규정을 찾았습니다.\n\n${results.map((r, i) => `${i + 1}. **${r.title}** (${r.category1} › ${r.category2})\n   → ${r.content.substring(0, 80)}...`).join("\n\n")}`;
      }

      const logEntry = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        query,
        matched: results.map((r) => r.id),
        topResult: results[0]?.title || "없음",
        feedback: null,
      };
      setQueryLogs((prev) => [logEntry, ...prev]);
      setMessages((prev) => [...prev, { role: "assistant", content: reply, results, timestamp: new Date() }]);
      setIsTyping(false);
    }, 900);
  };

  const handleFeedback = (logId, value) => {
    setQueryLogs((prev) => prev.map((l) => (l.id === logId ? { ...l, feedback: value } : l)));
  };

  const exportJSONL = () => {
    const lines = queryLogs.map((l) => JSON.stringify({ prompt: l.query, matched_rules: l.matched, top_result: l.topResult, feedback: l.feedback, timestamp: l.timestamp })).join("\n");
    const blob = new Blob([lines], { type: "application/jsonl" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rag_training_data_${new Date().toISOString().slice(0, 10)}.jsonl`;
    a.click();
  };

  const handleRuleClick = (ruleName) => {
    const rule = rulesData.find((r) => r.category2 === ruleName);
    if (rule) setSelectedRule(rule);
  };

  const filteredLogs = filterCat === "전체" ? queryLogs : queryLogs.filter((l) => l.matched.some((id) => { const r = rulesData.find((x) => x.id === id); return r && r.category1 === filterCat; }));

  return (
    <div style={{ fontFamily: "'Noto Sans KR', 'Malgun Gothic', sans-serif", display: "flex", flexDirection: "column", height: "100vh", background: "#0f1117", color: "#e8eaf0" }}>
      {/* Header */}
      <header style={{ background: "linear-gradient(135deg, #0d1b2e 0%, #162842 100%)", borderBottom: "1px solid #1e3a5f", padding: "0 20px", height: 58, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setSidebarOpen(o => !o)} style={{ background: "none", border: "none", color: "#4a7ab5", cursor: "pointer", fontSize: 18, padding: "4px 6px", borderRadius: 6 }}>☰</button>
          <div style={{ width: 30, height: 30, background: "linear-gradient(135deg, #1a6bd4, #4a9eff)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>⚖</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: "-0.3px", color: "#e8f4ff" }}>제규정 검색 시스템</div>
            <div style={{ fontSize: 10, color: "#6a8fb5", letterSpacing: "0.5px" }}>REGULATION SEARCH · v1.0</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["chat", "admin"].map((v) => (
            <button key={v} onClick={() => setActiveView(v)} style={{ padding: "5px 16px", borderRadius: 20, border: "1px solid", borderColor: activeView === v ? "#4a9eff" : "#1e3a5f", background: activeView === v ? "rgba(74,158,255,0.15)" : "transparent", color: activeView === v ? "#4a9eff" : "#6a8fb5", fontSize: 12, cursor: "pointer", fontWeight: activeView === v ? 600 : 400 }}>
              {v === "chat" ? "🔍 검색" : "📊 관리자"}
            </button>
          ))}
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        {sidebarOpen && (
          <aside style={{ width: 230, background: "#0d1520", borderRight: "1px solid #1a2d45", overflowY: "auto", flexShrink: 0, padding: "10px 0" }}>
            <div style={{ padding: "6px 14px 10px", fontSize: 10, color: "#4a6a8a", letterSpacing: "1px", fontWeight: 600, textTransform: "uppercase" }}>영역별 분류</div>
            {Object.entries(categories).map(([cat, subs]) => {
              const col = categoryColors[cat];
              const isExpanded = expandedCats[cat];
              return (
                <div key={cat}>
                  <button onClick={() => setExpandedCats((p) => ({ ...p, [cat]: !p[cat] }))} style={{ width: "100%", textAlign: "left", padding: "9px 14px", background: isExpanded ? `${col.accent}18` : "transparent", border: "none", borderLeft: isExpanded ? `3px solid ${col.accent}` : "3px solid transparent", color: isExpanded ? col.accent : "#8aa4c0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, fontWeight: isExpanded ? 600 : 400 }}>
                    <span>{cat}</span>
                    <span style={{ fontSize: 10, opacity: 0.7 }}>{isExpanded ? "▾" : "▸"} {subs.length}</span>
                  </button>
                  {isExpanded && (
                    <div style={{ background: "rgba(0,0,0,0.2)" }}>
                      {subs.map((sub) => {
                        const rule = rulesData.find((r) => r.category2 === sub);
                        const badge = rule ? hierarchyBadge[rule.hierarchy] : null;
                        return (
                          <button key={sub} onClick={() => handleRuleClick(sub)} style={{ width: "100%", textAlign: "left", padding: "6px 14px 6px 26px", background: selectedRule?.category2 === sub ? `${col.accent}18` : "transparent", border: "none", color: selectedRule?.category2 === sub ? col.accent : "#6a8aa8", cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                            {badge && <span style={{ fontSize: 9, padding: "1px 4px", borderRadius: 3, background: badge.bg, color: badge.color, fontWeight: 700, flexShrink: 0 }}>{rule.hierarchy}</span>}
                            {sub}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ margin: "14px 10px 0", padding: "10px", background: "rgba(74,158,255,0.06)", borderRadius: 7, border: "1px solid #1a3a5f" }}>
              <div style={{ fontSize: 10, color: "#4a7ab5", marginBottom: 7, fontWeight: 600 }}>위계 현황</div>
              {[["정관", 1, "#dc2626"], ["규정", 11, "#d97706"], ["규칙", 13, "#2563eb"], ["지침", 6, "#7c3aed"]].map(([name, count, color]) => (
                <div key={name} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6a8ab0", padding: "2px 0" }}>
                  <span>{name}</span><span style={{ color, fontWeight: 600 }}>{count}건</span>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Main */}
        <main style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {activeView === "chat" ? (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <div style={{ flex: 1, overflowY: "auto", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
                {messages.map((msg, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", gap: 8, alignItems: "flex-start" }}>
                    {msg.role === "assistant" && (
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #1a4a8a, #2a7adf)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0, marginTop: 2 }}>⚖</div>
                    )}
                    <div style={{ maxWidth: "74%", display: "flex", flexDirection: "column", gap: 7, alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}>
                      <div style={{ padding: "11px 15px", borderRadius: msg.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px", background: msg.role === "user" ? "linear-gradient(135deg, #1a5ab8, #2a7adf)" : "#141e2e", border: msg.role === "assistant" ? "1px solid #1a3050" : "none", fontSize: 13, lineHeight: 1.75, color: "#d8e8f8", whiteSpace: "pre-wrap" }}>
                        {msg.content.split(/\*\*(.*?)\*\*/g).map((part, j) => j % 2 === 1 ? <strong key={j} style={{ color: "#4a9eff" }}>{part}</strong> : part)}
                      </div>
                      {msg.results && msg.results.length > 0 && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 7, width: "100%" }}>
                          {msg.results.map((rule) => {
                            const col = categoryColors[rule.category1];
                            const badge = hierarchyBadge[rule.hierarchy];
                            return (
                              <div key={rule.id} onClick={() => setSelectedRule(rule)} style={{ padding: "9px 13px", background: "#0d1825", border: `1px solid ${col.accent}30`, borderLeft: `3px solid ${col.accent}`, borderRadius: "0 7px 7px 0", cursor: "pointer" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 3 }}>
                                  <span style={{ fontSize: 10, padding: "2px 5px", borderRadius: 3, background: badge.bg, color: badge.color, fontWeight: 700 }}>{rule.hierarchy}</span>
                                  <span style={{ fontSize: 12, fontWeight: 600, color: col.accent }}>{rule.title}</span>
                                  <span style={{ fontSize: 11, color: "#4a6a8a", marginLeft: "auto" }}>{rule.category1}</span>
                                </div>
                                <div style={{ fontSize: 12, color: "#6a8aa8", lineHeight: 1.5 }}>{rule.content.substring(0, 95)}...</div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      <div style={{ fontSize: 10, color: "#2a4a6a" }}>{msg.timestamp.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}</div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #1a4a8a, #2a7adf)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>⚖</div>
                    <div style={{ padding: "13px 16px", background: "#141e2e", borderRadius: "4px 16px 16px 16px", border: "1px solid #1a3050", display: "flex", gap: 5, alignItems: "center" }}>
                      {[0, 1, 2].map((i) => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#4a9eff", animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`, opacity: 0.6 }} />)}
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              <div style={{ padding: "7px 20px", display: "flex", gap: 7, flexWrap: "wrap", borderTop: "1px solid #0e1e30" }}>
                {["연차 사용 방법", "출장비 처리 절차", "퇴직금 계산 기준", "정보보안 위반 시 처리"].map((q) => (
                  <button key={q} onClick={() => setInput(q)} style={{ padding: "4px 11px", borderRadius: 20, border: "1px solid #1a3050", background: "rgba(74,158,255,0.07)", color: "#4a7ab5", fontSize: 11.5, cursor: "pointer" }}>{q}</button>
                ))}
              </div>
              <div style={{ padding: "10px 20px 14px", borderTop: "1px solid #0e1e30", display: "flex", gap: 8 }}>
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()} placeholder="규정 내용을 질문해 주세요 (예: 연차 신청은 며칠 전에 해야 하나요?)" style={{ flex: 1, padding: "11px 16px", borderRadius: 22, background: "#0d1825", border: "1px solid #1a3050", color: "#d8e8f8", fontSize: 13, outline: "none" }} />
                <button onClick={handleSend} style={{ padding: "11px 20px", borderRadius: 22, background: "linear-gradient(135deg, #1a5ab8, #2a7adf)", border: "none", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>검색 →</button>
              </div>
              <div style={{ textAlign: "center", fontSize: 11, color: "#2a4a6a", paddingBottom: 9 }}>⚠ 본 챗봇의 답변은 참고용입니다. 최종 판단은 원문 규정을 확인하시기 바랍니다.</div>
            </div>
          ) : (
            <div style={{ flex: 1, overflowY: "auto", padding: "22px" }}>
              <div style={{ maxWidth: 940, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: "#e8f4ff" }}>관리자 대시보드</h2>
                    <p style={{ margin: "3px 0 0", fontSize: 12, color: "#4a7ab5" }}>검색 로그 및 RAG 학습 데이터 관리</p>
                  </div>
                  <button onClick={exportJSONL} style={{ padding: "9px 18px", borderRadius: 7, background: "linear-gradient(135deg, #1a4a2a, #2a7a4a)", border: "1px solid #2a6a3a", color: "#4adf9a", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>⬇ JSONL 내보내기</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 20 }}>
                  {[
                    { label: "총 질문 수", value: queryLogs.length, color: "#4a9eff" },
                    { label: "매칭 성공", value: queryLogs.filter((l) => l.matched.length > 0).length, color: "#4adf9a" },
                    { label: "매칭 실패", value: queryLogs.filter((l) => l.matched.length === 0).length, color: "#ff6a6a" },
                    { label: "피드백 완료", value: queryLogs.filter((l) => l.feedback !== null).length, color: "#c94aff" },
                  ].map(({ label, value, color }) => (
                    <div key={label} style={{ padding: "14px 18px", background: "#0d1825", border: "1px solid #1a3050", borderRadius: 9 }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color }}>{value}</div>
                      <div style={{ fontSize: 11, color: "#4a6a8a", marginTop: 3 }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 7, marginBottom: 14, flexWrap: "wrap" }}>
                  {["전체", ...Object.keys(categories)].map((cat) => (
                    <button key={cat} onClick={() => setFilterCat(cat)} style={{ padding: "4px 13px", borderRadius: 20, border: "1px solid", borderColor: filterCat === cat ? "#4a9eff" : "#1a3050", background: filterCat === cat ? "rgba(74,158,255,0.15)" : "transparent", color: filterCat === cat ? "#4a9eff" : "#4a6a8a", fontSize: 11.5, cursor: "pointer" }}>{cat}</button>
                  ))}
                </div>
                <div style={{ background: "#0d1825", border: "1px solid #1a3050", borderRadius: 9, overflow: "hidden" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "#0a1420", borderBottom: "1px solid #1a3050" }}>
                        {["시간", "질문 내용", "매칭 규정", "최상위 결과", "피드백"].map((h) => (
                          <th key={h} style={{ padding: "9px 13px", textAlign: "left", fontSize: 11, color: "#4a6a8a", fontWeight: 600 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLogs.length === 0 ? (
                        <tr><td colSpan={5} style={{ padding: "30px", textAlign: "center", color: "#2a4a6a", fontSize: 13 }}>아직 검색 기록이 없습니다. 챗봇에서 질문해 보세요!</td></tr>
                      ) : (
                        filteredLogs.map((log) => (
                          <tr key={log.id} style={{ borderBottom: "1px solid #0e1e2e" }}>
                            <td style={{ padding: "9px 13px", fontSize: 11, color: "#4a6a8a", whiteSpace: "nowrap" }}>{new Date(log.timestamp).toLocaleString("ko-KR", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })}</td>
                            <td style={{ padding: "9px 13px", fontSize: 12.5, color: "#c8d8e8", maxWidth: 200 }}>{log.query}</td>
                            <td style={{ padding: "9px 13px" }}>
                              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                                {log.matched.length === 0 ? <span style={{ fontSize: 11, color: "#ff6a6a" }}>없음</span> : log.matched.map((id) => <span key={id} style={{ fontSize: 10, padding: "2px 5px", borderRadius: 3, background: "#1a2a3a", color: "#4a9eff" }}>{id}</span>)}
                              </div>
                            </td>
                            <td style={{ padding: "9px 13px", fontSize: 11.5, color: "#8ab8d8" }}>{log.topResult}</td>
                            <td style={{ padding: "9px 13px" }}>
                              <div style={{ display: "flex", gap: 5 }}>
                                {[["👍", true], ["👎", false]].map(([emoji, val]) => (
                                  <button key={String(val)} onClick={() => handleFeedback(log.id, val)} style={{ padding: "3px 7px", borderRadius: 5, border: "1px solid", borderColor: log.feedback === val ? (val ? "#2a6a3a" : "#6a1a1a") : "#1a3050", background: log.feedback === val ? (val ? "rgba(74,223,154,0.2)" : "rgba(255,106,106,0.2)") : "transparent", fontSize: 13, cursor: "pointer" }}>{emoji}</button>
                                ))}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                <div style={{ marginTop: 14, padding: "11px 15px", background: "#0a1a0a", border: "1px solid #1a3a2a", borderRadius: 7, fontSize: 12, color: "#4a8a5a" }}>
                  💡 <strong>RAG 전환 안내:</strong> "JSONL 내보내기"로 다운로드한 파일은 ChromaDB, Pinecone 등 Vector DB 학습에 바로 활용 가능합니다. 피드백(👍/👎) 데이터가 많을수록 검색 품질이 향상됩니다.
                </div>
              </div>
            </div>
          )}

          {/* Rule Detail Panel */}
          {selectedRule && (
            <div style={{ width: 300, background: "#0a1420", borderLeft: "1px solid #1a3050", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ padding: "14px 18px", borderBottom: "1px solid #1a3050", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#8ab8e8" }}>규정 상세</span>
                <button onClick={() => setSelectedRule(null)} style={{ background: "none", border: "none", color: "#4a6a8a", cursor: "pointer", fontSize: 18, lineHeight: 1 }}>×</button>
              </div>
              <div style={{ padding: "18px", overflowY: "auto", flex: 1 }}>
                <div style={{ marginBottom: 10, display: "flex", gap: 7, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: hierarchyBadge[selectedRule.hierarchy]?.bg, color: hierarchyBadge[selectedRule.hierarchy]?.color, fontWeight: 700 }}>{selectedRule.hierarchy}</span>
                  <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: "rgba(74,158,255,0.1)", color: "#4a9eff" }}>{selectedRule.category1}</span>
                </div>
                <h3 style={{ margin: "0 0 7px", fontSize: 15, color: "#d8e8f8", fontWeight: 700 }}>{selectedRule.title}</h3>
                <div style={{ fontSize: 10, color: "#3a5a7a", marginBottom: 14 }}>ID: {selectedRule.id}</div>
                <div style={{ fontSize: 12.5, color: "#8aa8c8", lineHeight: 1.8, background: "#0d1825", padding: 12, borderRadius: 7, border: "1px solid #1a3050" }}>{selectedRule.content}</div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 10, color: "#3a5a7a", marginBottom: 7, fontWeight: 600, letterSpacing: "0.5px" }}>관련 키워드</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {selectedRule.keywords.map((kw) => (
                      <span key={kw} style={{ fontSize: 11, padding: "3px 7px", borderRadius: 12, background: "#0d1825", border: "1px solid #1a3050", color: "#4a7ab5" }}>#{kw}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1); } }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1a3050; border-radius: 3px; }
        input::placeholder { color: #2a4a6a; }
      `}</style>
    </div>
  );
}
