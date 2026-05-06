import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const COLORS = {
  bg: "#0a0f0c",
  panel: "#111a14",
  border: "#1e2e22",
  accent: "#52C98A",
  accentDim: "#2a6344",
  accentGlow: "rgba(82,201,138,0.15)",
  text: "#e4ede8",
  muted: "#6b8a75",
  gold: "#c8a96e",
  red: "#e05555",
};

const METHODOLOGY = [
  {
    phase: "01",
    title: "数据提取",
    tool: "MySQL",
    desc: "从培训管理系统抽取全员培训记录、出勤数据、测评成绩及满意度反馈表，建立分析底表。",
    icon: "⬡",
  },
  {
    phase: "02",
    title: "指标框架",
    tool: "Excel / SPSS",
    desc: "围绕培训目标、参与情况、能力提升、满意度四维构建KPI体系，定义各层级基准线。",
    icon: "◈",
  },
  {
    phase: "03",
    title: "统计分析",
    tool: "SPSS / AMOS",
    desc: "信度效度检验（Cronbach α > 0.8），探索性与验证性因子分析，回归与中介调节检验。",
    icon: "∿",
  },
  {
    phase: "04",
    title: "可视化输出",
    tool: "Tableau",
    desc: "搭建能力素质分析仪表盘，支持按岗位、部门、月份筛选，输出管理层月报。",
    icon: "▦",
  },
];

const FINDINGS = [
  {
    stat: "98%",
    label: "员工培训满意度",
    sub: "优化后较基线+6pp",
    color: COLORS.accent,
  },
  {
    stat: "35.98%",
    label: "疏离感对离职的间接解释力",
    sub: "Bootstrap 95% CI [0.056, 0.260]",
    color: COLORS.gold,
  },
  {
    stat: "β = 0.579",
    label: "资质过剩感 → 离职倾向",
    sub: "p < 0.001，显著正向",
    color: COLORS.red,
  },
  {
    stat: "260份",
    label: "有效问卷 · 有效率95%",
    sub: "南京汽车4S旗舰门店",
    color: COLORS.accent,
  },
];

const HYPOTHESES = [
  {
    id: "H1",
    text: "资质过剩感对员工离职倾向具有显著正向影响",
    result: "✓ 成立",
    ok: true,
    detail: "β=0.426, t=5.529, p<0.001",
  },
  {
    id: "H2",
    text: "工作疏离感在资质过剩感与离职倾向之间起部分中介作用",
    result: "✓ 成立",
    ok: true,
    detail: "间接效应=0.153，CI不含零",
  },
  {
    id: "H3",
    text: "组织认同感负向调节工作疏离感→离职倾向的关系",
    result: "✓ 成立",
    ok: true,
    detail: "β(M×V)=-0.053, p=0.0015",
  },
];

// ─── MINI BAR CHART ───────────────────────────────────────────────────────────

function MiniBarChart() {
  const [animated, setAnimated] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setAnimated(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const bars = [
    { label: "资质过剩感", val: 0.76, color: COLORS.red },
    { label: "工作疏离感", val: 0.34, color: COLORS.gold },
    { label: "组织认同感", val: -0.7, color: COLORS.accent },
  ];

  return (
    <div ref={ref} style={{ width: "100%" }}>
      <div
        style={{
          fontSize: 10,
          color: COLORS.muted,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        Pearson 相关系数（vs 离职倾向）
      </div>
      {bars.map((b, i) => (
        <div key={i} style={{ marginBottom: 12 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11,
              color: COLORS.muted,
              marginBottom: 4,
            }}
          >
            <span>{b.label}</span>
            <span style={{ color: b.color }}>
              {b.val > 0 ? `+${b.val}` : b.val}
            </span>
          </div>
          <div
            style={{
              height: 6,
              background: "#1a2a1f",
              borderRadius: 3,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: b.val < 0 ? `${(1 + b.val) * 50}%` : "50%",
                width: animated ? `${Math.abs(b.val) * 50}%` : "0%",
                height: "100%",
                background: b.color,
                borderRadius: 3,
                transition: `width 1s ease ${i * 0.15}s`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                width: 1,
                height: "100%",
                background: "#2a4a32",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── PATH DIAGRAM ────────────────────────────────────────────────────────────

function PathDiagram() {
  const [hovered, setHovered] = useState(null);

  const nodes = [
    {
      id: "X",
      label: "资质过剩感",
      sub: "Perceived\nOverqualification",
      x: 6,
      y: 50,
    },
    { id: "M", label: "工作疏离感", sub: "Work\nAlientation", x: 48, y: 12 },
    {
      id: "V",
      label: "组织认同感",
      sub: "Organizational\nIdentification",
      x: 48,
      y: 88,
    },
    { id: "Y", label: "离职倾向", sub: "Turnover\nIntention", x: 90, y: 50 },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 200,
        userSelect: "none",
      }}
    >
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <defs>
          <marker
            id="arr"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill={COLORS.accent} />
          </marker>
          <marker
            id="arr2"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill={COLORS.gold} />
          </marker>
        </defs>
        <line
          x1="16%"
          y1="44%"
          x2="44%"
          y2="18%"
          stroke={COLORS.accent}
          strokeWidth="1.5"
          markerEnd="url(#arr)"
        />
        <text
          x="26%"
          y="27%"
          fill={COLORS.accent}
          fontSize="9"
          textAnchor="middle"
        >
          β=0.705***
        </text>
        <line
          x1="16%"
          y1="50%"
          x2="84%"
          y2="50%"
          stroke={COLORS.accent}
          strokeWidth="1.5"
          markerEnd="url(#arr)"
        />
        <text
          x="50%"
          y="47%"
          fill={COLORS.accent}
          fontSize="9"
          textAnchor="middle"
        >
          β=0.426***
        </text>
        <line
          x1="57%"
          y1="18%"
          x2="84%"
          y2="44%"
          stroke={COLORS.accent}
          strokeWidth="1.5"
          markerEnd="url(#arr)"
        />
        <text
          x="75%"
          y="28%"
          fill={COLORS.accent}
          fontSize="9"
          textAnchor="middle"
        >
          β=0.218**
        </text>
        <line
          x1="53%"
          y1="80%"
          x2="65%"
          y2="55%"
          stroke={COLORS.gold}
          strokeWidth="1.5"
          strokeDasharray="4,3"
          markerEnd="url(#arr2)"
        />
        <text
          x="56%"
          y="70%"
          fill={COLORS.gold}
          fontSize="9"
          textAnchor="middle"
        >
          β=−0.053*
        </text>
      </svg>

      {nodes.map((n) => (
        <div
          key={n.id}
          onMouseEnter={() => setHovered(n.id)}
          onMouseLeave={() => setHovered(null)}
          style={{
            position: "absolute",
            left: `${n.x}%`,
            top: `${n.y}%`,
            transform: "translate(-50%, -50%)",
            background: hovered === n.id ? COLORS.accentGlow : COLORS.panel,
            border: `1px solid ${
              hovered === n.id ? COLORS.accent : COLORS.border
            }`,
            borderRadius: 8,
            padding: "8px 12px",
            textAlign: "center",
            cursor: "default",
            transition: "all 0.2s",
            minWidth: 90,
            zIndex: 2,
          }}
        >
          <div
            style={{ fontSize: 9, color: COLORS.muted, letterSpacing: "0.1em" }}
          >
            {n.id}
          </div>
          <div
            style={{
              fontSize: 11,
              color: COLORS.text,
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            {n.label}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────────────────

function SectionHeader({ no, title, sub }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontSize: 10,
            letterSpacing: "0.2em",
            color: COLORS.accent,
            fontFamily: "monospace",
          }}
        >
          {no}
        </span>
        <div style={{ flex: 1, height: 1, background: COLORS.border }} />
      </div>
      <h2
        style={{
          fontSize: 22,
          fontWeight: 500,
          color: COLORS.text,
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
      {sub && (
        <p
          style={{
            fontSize: 13,
            color: COLORS.muted,
            marginTop: 6,
            lineHeight: 1.6,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

export default function AutomotiveProject() {
  const [activeTab, setActiveTab] = useState("research");
  const [expandedH, setExpandedH] = useState(null);

  return (
    <div
      style={{
        background: COLORS.bg,
        minHeight: "100vh",
        color: COLORS.text,
        fontFamily: "'Georgia', 'Noto Serif SC', serif",
        padding: "0 0 80px",
      }}
    >
      {/* ── HERO ── */}
      <div
        style={{
          position: "relative",
          padding: "64px 32px 48px",
          borderBottom: `1px solid ${COLORS.border}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage: `repeating-linear-gradient(0deg, ${COLORS.accent} 0, ${COLORS.accent} 1px, transparent 1px, transparent 40px),
            repeating-linear-gradient(90deg, ${COLORS.accent} 0, ${COLORS.accent} 1px, transparent 1px, transparent 40px)`,
          }}
        />
        <div style={{ maxWidth: 740, margin: "0 auto", position: "relative" }}>
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              marginBottom: 20,
            }}
          >
            {[
              "数据方向",
              "人力资源管理",
              "汽车零售业",
              "MySQL · Tableau · SPSS",
            ].map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 10,
                  padding: "3px 10px",
                  borderRadius: 4,
                  background: COLORS.accentGlow,
                  color: COLORS.accent,
                  border: `1px solid ${COLORS.accentDim}`,
                  letterSpacing: "0.05em",
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <h1
            style={{
              fontSize: "clamp(24px, 5vw, 40px)",
              fontWeight: 400,
              lineHeight: 1.25,
              margin: "0 0 16px",
              color: "#fff",
            }}
          >
            汽车零售业培训运营分析
            <br />
            <span style={{ color: COLORS.accent }}>& 员工离职预测研究</span>
          </h1>
          <p
            style={{
              fontSize: 15,
              color: COLORS.muted,
              lineHeight: 1.8,
              maxWidth: 600,
              margin: "0 0 32px",
            }}
          >
            结合江苏华海汽车销售有限公司培训项目实习经验与南京信息工程大学本科毕业论文，
            从数据驱动运营与实证研究双视角，探讨员工资质过剩感对离职意向的影响机制。
          </p>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {[
              { label: "周期", val: "2024.08 — 2025.05" },
              { label: "角色", val: "培训数据分析实习生 / 独立研究者" },
              { label: "样本", val: "260份有效问卷" },
            ].map((m) => (
              <div key={m.label}>
                <div
                  style={{
                    fontSize: 10,
                    color: COLORS.muted,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {m.label}
                </div>
                <div style={{ fontSize: 13, color: COLORS.text, marginTop: 3 }}>
                  {m.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 740, margin: "0 auto", padding: "0 32px" }}>
        {/* ── KEY METRICS ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 12,
            padding: "36px 0",
          }}
        >
          {FINDINGS.map((f, i) => (
            <div
              key={i}
              style={{
                background: COLORS.panel,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: "18px 16px",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(20px, 4vw, 28px)",
                  fontWeight: 500,
                  color: f.color,
                  fontFamily: "monospace",
                  lineHeight: 1,
                }}
              >
                {f.stat}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.text,
                  marginTop: 8,
                  lineHeight: 1.4,
                }}
              >
                {f.label}
              </div>
              <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 4 }}>
                {f.sub}
              </div>
            </div>
          ))}
        </div>

        {/* ── TABS ── */}
        <div
          style={{
            display: "flex",
            gap: 4,
            borderBottom: `1px solid ${COLORS.border}`,
            marginBottom: 40,
          }}
        >
          {[
            { id: "research", label: "研究设计" },
            { id: "data", label: "数据分析" },
            { id: "findings", label: "研究结论" },
            { id: "ops", label: "运营实践" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "10px 16px",
                fontSize: 13,
                color: activeTab === t.id ? COLORS.accent : COLORS.muted,
                borderBottom: `2px solid ${
                  activeTab === t.id ? COLORS.accent : "transparent"
                }`,
                marginBottom: -1,
                transition: "all 0.2s",
                fontFamily: "inherit",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── TAB: RESEARCH ── */}
        {activeTab === "research" && (
          <div>
            <SectionHeader
              no="01 // METHODOLOGY"
              title="研究方法论"
              sub="基于资源保存理论（COR）与心理契约违背，构建有调节的中介模型。"
            />
            <div
              style={{
                background: COLORS.panel,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 12,
                padding: "28px 24px",
                marginBottom: 32,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.muted,
                  marginBottom: 20,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                理论模型路径图 · 悬停节点查看说明
              </div>
              <PathDiagram />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 32,
              }}
            >
              {METHODOLOGY.map((m) => (
                <div
                  key={m.phase}
                  style={{
                    background: COLORS.panel,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 10,
                    padding: "18px 16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 22,
                        color: COLORS.accent,
                        lineHeight: 1,
                      }}
                    >
                      {m.icon}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: "monospace",
                        color: COLORS.accentDim,
                      }}
                    >
                      PHASE {m.phase}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: COLORS.text,
                      marginBottom: 4,
                    }}
                  >
                    {m.title}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: COLORS.accent,
                      background: COLORS.accentGlow,
                      borderRadius: 3,
                      padding: "2px 6px",
                      display: "inline-block",
                      marginBottom: 8,
                    }}
                  >
                    {m.tool}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: COLORS.muted,
                      lineHeight: 1.6,
                    }}
                  >
                    {m.desc}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                background: COLORS.panel,
                border: `1px solid ${COLORS.accentDim}`,
                borderRadius: 10,
                padding: "16px 20px",
                borderLeft: `3px solid ${COLORS.accent}`,
              }}
            >
              <div
                style={{ fontSize: 11, color: COLORS.accent, marginBottom: 6 }}
              >
                研究假设
              </div>
              {HYPOTHESES.map((h) => (
                <div
                  key={h.id}
                  style={{
                    display: "flex",
                    gap: 10,
                    marginBottom: 8,
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      color: COLORS.accent,
                      fontFamily: "monospace",
                      minWidth: 24,
                      marginTop: 2,
                    }}
                  >
                    {h.id}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: COLORS.muted,
                      lineHeight: 1.6,
                    }}
                  >
                    {h.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB: DATA ── */}
        {activeTab === "data" && (
          <div>
            <SectionHeader
              no="02 // DATA ANALYSIS"
              title="数据分析过程"
              sub="MySQL提取 → SPSS建模 → Tableau可视化，全链路数据驱动。"
            />
            <div style={{ marginBottom: 28 }}>
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.muted,
                  marginBottom: 16,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                信度与效度
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 10,
                }}
              >
                {[
                  {
                    dim: "资质过剩感",
                    alpha: "0.845",
                    kmo: "0.749",
                    ave: "0.582",
                  },
                  {
                    dim: "工作疏离感",
                    alpha: "0.858",
                    kmo: "0.710",
                    ave: "0.606",
                  },
                  {
                    dim: "组织认同感",
                    alpha: "0.839",
                    kmo: "0.736",
                    ave: "0.569",
                  },
                  {
                    dim: "离职倾向",
                    alpha: "0.842",
                    kmo: "0.754",
                    ave: "0.576",
                  },
                ].map((d) => (
                  <div
                    key={d.dim}
                    style={{
                      background: COLORS.panel,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 8,
                      padding: "14px 12px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        color: COLORS.text,
                        marginBottom: 10,
                        lineHeight: 1.3,
                      }}
                    >
                      {d.dim}
                    </div>
                    {[
                      ["α", d.alpha],
                      ["KMO", d.kmo],
                      ["AVE", d.ave],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: 4,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 10,
                            color: COLORS.muted,
                            fontFamily: "monospace",
                          }}
                        >
                          {k}
                        </span>
                        <span
                          style={{
                            fontSize: 10,
                            color: COLORS.accent,
                            fontFamily: "monospace",
                          }}
                        >
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{
                background: COLORS.panel,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: "20px",
                marginBottom: 28,
              }}
            >
              <MiniBarChart />
            </div>
            <div style={{ marginBottom: 28 }}>
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.muted,
                  marginBottom: 16,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                样本结构（n=260）
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {[
                  {
                    title: "年龄分布",
                    bars: [
                      { l: "≤25岁", v: 39.2 },
                      { l: "26-30岁", v: 32.7 },
                      { l: "31-40岁", v: 20.4 },
                      { l: ">40岁", v: 7.7 },
                    ],
                  },
                  {
                    title: "学历构成",
                    bars: [
                      { l: "本科", v: 46.9 },
                      { l: "专科", v: 26.2 },
                      { l: "硕士+", v: 13.9 },
                      { l: "高中及以下", v: 13.1 },
                    ],
                  },
                ].map((group) => (
                  <div
                    key={group.title}
                    style={{
                      background: COLORS.panel,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 10,
                      padding: "16px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        color: COLORS.muted,
                        marginBottom: 14,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {group.title}
                    </div>
                    {group.bars.map((b, i) => (
                      <div key={i} style={{ marginBottom: 10 }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 11,
                            color: COLORS.muted,
                            marginBottom: 4,
                          }}
                        >
                          <span>{b.l}</span>
                          <span style={{ color: COLORS.accent }}>{b.v}%</span>
                        </div>
                        <div
                          style={{
                            height: 5,
                            background: "#1a2a1f",
                            borderRadius: 3,
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${b.v}%`,
                              height: "100%",
                              background: COLORS.accent,
                              borderRadius: 3,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{
                background: COLORS.panel,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: "20px",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.muted,
                  marginBottom: 16,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                模型拟合优度（CFA · AMOS 29.0）
              </div>
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                {[
                  { name: "χ²/df", val: "2.561", threshold: "<3" },
                  { name: "IFI", val: "0.932", threshold: "≥0.9" },
                  { name: "TLI", val: "0.904", threshold: "≥0.9" },
                  { name: "CFI", val: "0.931", threshold: "≥0.9" },
                  { name: "RMSEA", val: "0.078", threshold: "≤0.1" },
                ].map((f) => (
                  <div key={f.name} style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontSize: 18,
                        fontFamily: "monospace",
                        color: COLORS.accent,
                      }}
                    >
                      {f.val}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: COLORS.muted,
                        marginTop: 2,
                      }}
                    >
                      {f.name}
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        color: COLORS.accentDim,
                        marginTop: 1,
                      }}
                    >
                      标准 {f.threshold}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: FINDINGS ── */}
        {activeTab === "findings" && (
          <div>
            <SectionHeader
              no="03 // FINDINGS"
              title="研究结论"
              sub="三大假设全部得到实证支持，为企业人力资源管理提供直接决策依据。"
            />
            {HYPOTHESES.map((h) => (
              <div
                key={h.id}
                onClick={() => setExpandedH(expandedH === h.id ? null : h.id)}
                style={{
                  background: COLORS.panel,
                  border: `1px solid ${
                    expandedH === h.id ? COLORS.accent : COLORS.border
                  }`,
                  borderRadius: 10,
                  marginBottom: 10,
                  cursor: "pointer",
                  overflow: "hidden",
                  transition: "border-color 0.2s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "16px 20px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "monospace",
                      color: COLORS.accent,
                      fontSize: 13,
                      minWidth: 28,
                    }}
                  >
                    {h.id}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      fontSize: 13,
                      color: COLORS.text,
                      lineHeight: 1.5,
                    }}
                  >
                    {h.text}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: COLORS.accent,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h.result}
                  </span>
                  <span
                    style={{
                      color: COLORS.muted,
                      fontSize: 11,
                      transition: "transform 0.2s",
                      transform: expandedH === h.id ? "rotate(90deg)" : "none",
                    }}
                  >
                    ▶
                  </span>
                </div>
                {expandedH === h.id && (
                  <div
                    style={{
                      padding: "0 20px 16px 62px",
                      borderTop: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <div
                      style={{
                        paddingTop: 12,
                        fontSize: 12,
                        color: COLORS.muted,
                      }}
                    >
                      <span
                        style={{ color: COLORS.gold, fontFamily: "monospace" }}
                      >
                        {h.detail}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div style={{ marginTop: 32 }}>
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.muted,
                  marginBottom: 16,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                调节效应：组织认同感的缓冲作用
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 10,
                }}
              >
                {[
                  {
                    level: "低组织认同",
                    beta: "β=0.400***",
                    effect: "疏离感强烈转化为离职",
                    color: COLORS.red,
                  },
                  {
                    level: "中等组织认同",
                    beta: "β=0.169*",
                    effect: "影响仍显著但减弱",
                    color: COLORS.gold,
                  },
                  {
                    level: "高组织认同",
                    beta: "β=−0.062 (ns)",
                    effect: "影响消除，起缓冲作用",
                    color: COLORS.accent,
                  },
                ].map((s) => (
                  <div
                    key={s.level}
                    style={{
                      background: COLORS.panel,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 8,
                      padding: "14px",
                      borderTop: `2px solid ${s.color}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        color: COLORS.text,
                        marginBottom: 8,
                      }}
                    >
                      {s.level}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontFamily: "monospace",
                        color: s.color,
                        marginBottom: 6,
                      }}
                    >
                      {s.beta}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: COLORS.muted,
                        lineHeight: 1.5,
                      }}
                    >
                      {s.effect}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{
                marginTop: 28,
                background: COLORS.panel,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: "20px",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.muted,
                  marginBottom: 16,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                管理启示
              </div>
              {[
                {
                  icon: "⬡",
                  title: "优化人岗匹配",
                  text: "运用科学测评工具系统评估员工综合素质，在岗位设计中适当提升任务挑战性，为高资质员工创造成就感。",
                },
                {
                  icon: "◈",
                  title: "丰富职业发展通道",
                  text: "设立内部培训师、顾问型销售、项目负责人等晋升机制，减少因发展空间受限引发的离职意愿。",
                },
                {
                  icon: "∿",
                  title: "强化组织认同感",
                  text: "通过完善内部沟通机制、公平晋升路径和企业文化建设，使员工对组织目标产生价值认同，有效缓冲疏离感。",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 14,
                    marginBottom: i < 2 ? 14 : 0,
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{ fontSize: 18, color: COLORS.accent, minWidth: 22 }}
                  >
                    {item.icon}
                  </span>
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        color: COLORS.text,
                        marginBottom: 4,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: COLORS.muted,
                        lineHeight: 1.6,
                      }}
                    >
                      {item.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB: OPS ── */}
        {activeTab === "ops" && (
          <div>
            <SectionHeader
              no="04 // OPERATIONS"
              title="培训运营实践"
              sub="江苏华海汽车销售有限公司 · 2024.08—2024.12 · 数据驱动运营实习"
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 28,
              }}
            >
              {[
                {
                  title: "数据提取 · MySQL",
                  items: [
                    "连接培训管理系统数据库，抽取全员培训出勤记录",
                    "关联反馈表与测评成绩，构建分析底表",
                    "按岗位、月份、培训类型建立分层视图",
                  ],
                  accent: COLORS.accent,
                },
                {
                  title: "能力分析 · Tableau",
                  items: [
                    "搭建能力素质分析仪表盘，支持多维筛选",
                    "可视化培训效果趋势与人员表现分层",
                    "输出管理层月度汇报，支持资源分配决策",
                  ],
                  accent: COLORS.gold,
                },
                {
                  title: "项目管理 · Jira",
                  items: [
                    "管理培训项目全生命周期，看板追踪进度",
                    "记录问题状态与交付节点，提升执行透明度",
                    "跨部门协同，确保培训节点按时落地",
                  ],
                  accent: COLORS.accent,
                },
                {
                  title: "量化成果",
                  items: [
                    "员工培训满意度提升至 98%",
                    "培训效果监测体系从无到有搭建完成",
                    "特定科目重复性工作处理效率显著提升",
                  ],
                  accent: COLORS.gold,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  style={{
                    background: COLORS.panel,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 10,
                    padding: "18px 16px",
                    borderLeft: `3px solid ${card.accent}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      color: card.accent,
                      marginBottom: 12,
                    }}
                  >
                    {card.title}
                  </div>
                  {card.items.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: 8,
                        marginBottom: 8,
                        alignItems: "flex-start",
                      }}
                    >
                      <span
                        style={{
                          color: card.accent,
                          fontSize: 10,
                          marginTop: 3,
                        }}
                      >
                        ·
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: COLORS.muted,
                          lineHeight: 1.6,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div
              style={{
                background: COLORS.panel,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: "20px",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.muted,
                  marginBottom: 12,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                项目与论文的关联性
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: COLORS.muted,
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                实习期间观察到汽车零售一线员工的
                <span style={{ color: COLORS.accent }}>资质过剩现象普遍</span>——
                本科及以上学历占比约60%，但岗位以重复性销售任务为主。
                这一现实问题直接启发了毕业论文选题，形成「实践观察 → 理论建模 →
                实证检验 → 管理建议」
                的完整研究闭环。数据分析技能在论文中得到延伸：MySQL底表设计思路迁移至问卷数据整理，
                Tableau仪表盘经验支撑了分层描述性统计的呈现设计。
              </p>
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 56,
            paddingTop: 24,
            borderTop: `1px solid ${COLORS.border}`,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ fontSize: 11, color: COLORS.muted }}>
            ⚠️ 论文数据已用于学术发表，问卷原始数据不对外公开
          </div>
          <div style={{ fontSize: 11, color: COLORS.accentDim }}>
            Jin Kun · Portfolio 2025 ·{" "}
            <span style={{ color: COLORS.accent }}>②</span> Automotive
          </div>
        </div>
      </div>
    </div>
  );
}
