import { Leafer, Group, Rect, Text, Line, Ellipse, Path } from "leafer-ui";

interface SlideSpec {
  index: number;
  actIndex: number;
  actTitle: string;
  chapter: string;
  title: string;
  subtitle: string;
  accent: string;
  takeaway: string;
  render: (g: Group, w: number, h: number) => void;
}

const SLIDE_W = 1040;
const SLIDE_H = 540;
const SLIDE_GAP = 80;

// 插图的框（章节/标题/副题/配文）是画廊的界面语言，颜色跟着 :root 的 token 走；
// 画里的配色仍留在 SLIDES 里按幅设定。
const cssColor = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

// 手机端 CSS 要用同一个比例算插图高度：唯一真源写进自定义属性，别在 calc() 里再抄一遍
document.documentElement.style.setProperty("--slide-w", String(SLIDE_W));
document.documentElement.style.setProperty("--slide-h", String(SLIDE_H));

const SLIDES: SlideSpec[] = [
  // ==================== 第一幕：重新定义问题——为什么 3x 远远不够（图 01 - 图 04） ====================
  {
    index: 1,
    actIndex: 1,
    actTitle: "第一幕 · 重新定义问题：为什么 3x 远远不够",
    chapter: "第一幕 · 图 01｜开篇反常识",
    title: "图 01｜90 天压成 30 天（3x 局部提速） vs 经过验证的有效产出 × 10",
    subtitle: "不要只把旧计划加快 3 倍就沾沾自喜，真正目标是经过验证的有效产出翻 10 倍",
    accent: "#38BDF8",
    takeaway: "瓶颈不在模型写代码多快，而在野心上限 + 验证、决策与该砍就砍这三件事。",
    render: (g, w) => {
      g.add(new Text({ x: 40, y: 120, text: "传统保守估算：90 天（旧计划不变）", fill: "#94A3B8", fontSize: 15, fontWeight: "bold" }));
      g.add(new Rect({ x: 40, y: 150, width: 880, height: 32, fill: "#1E293B", cornerRadius: 8 }));
      g.add(new Rect({ x: 40, y: 150, width: 294, height: 32, fill: "#F59E0B", cornerRadius: 8 }));
      // 整句 13px 宽 308px，橙色段只有 280px：后半句落在深色轨道上会变成深底深字，拆到橙色段外换成浅色
      g.add(new Text({ x: 54, y: 158, text: "压到 30 天（仅 3x 局部提速）", fill: "#090D16", fontSize: 13, fontWeight: "bold" }));
      g.add(new Text({ x: 350, y: 158, text: "仍留了七成潜力没挖", fill: "#94A3B8", fontSize: 13, fontWeight: "bold" }));

      g.add(new Text({ x: 40, y: 215, text: "升维目标：经过验证的有效产出 × 10", fill: "#38BDF8", fontSize: 15, fontWeight: "bold" }));
      for (let i = 0; i < 10; i++) {
        g.add(new Rect({
          x: 40 + i * 96,
          y: 248,
          width: 82,
          height: 110,
          fill: i < 1 ? "#F59E0B" : "rgba(56, 189, 248, 0.22)",
          stroke: "#38BDF8",
          strokeWidth: 1.5,
          cornerRadius: 10,
        }));
        g.add(new Text({
          x: 62 + i * 96,
          y: 292,
          text: `${i + 1}x`,
          fill: i < 1 ? "#090D16" : "#38BDF8",
          fontSize: 18,
          fontWeight: "bold",
        }));
      }
      g.add(new Text({ x: 40, y: 382, width: w - 80, text: "90 天变 30 天只是更快地执行旧计划；10x 是重新设计整个交付与验证系统。", fill: "#CBD5E1", fontSize: 14 }));
    },
  },
  {
    index: 2,
    actIndex: 1,
    actTitle: "第一幕 · 重新定义问题：为什么 3x 远远不够",
    chapter: "第一幕 · 图 02｜摸清能力上限",
    title: "图 02｜只适合干小活 vs 超级智能版本（你摸到的上限）",
    subtitle: "交给 agent 的活有多大，你能摸清的它的能力就有多大",
    accent: "#E07A5F",
    takeaway: "交给 agent 的活有多大，你能摸清的它的能力就有多大。",
    render: (g) => {
      g.add(new Text({ x: 210, y: 116, text: "只适合干小活", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));

      const dashedTiers = [
        { label: "业务", y: 146, h: 52, w: 280, x: 120 },
        { label: "产品", y: 206, h: 46, w: 256, x: 132 },
        { label: "功能", y: 260, h: 42, w: 232, x: 144 },
      ];
      dashedTiers.forEach((t) => {
        g.add(new Rect({
          x: t.x,
          y: t.y,
          width: t.w,
          height: t.h,
          fill: "rgba(30, 41, 59, 0.35)",
          stroke: "#64748B",
          strokeWidth: 1.5,
          dashPattern: [6, 5],
          cornerRadius: 6,
        }));
        g.add(new Text({
          x: t.x + t.w / 2 - 16,
          y: t.y + t.h / 2 - 8,
          text: t.label,
          fill: "#94A3B8",
          fontSize: 14,
        }));
      });

      g.add(new Line({ points: [100, 312, 420, 312], stroke: "#E07A5F", strokeWidth: 3 }));
      g.add(new Rect({
        x: 156,
        y: 320,
        width: 208,
        height: 40,
        fill: "#292524",
        stroke: "#E7E5E4",
        strokeWidth: 2,
        cornerRadius: 6,
      }));
      g.add(new Text({ x: 236, y: 332, text: "小任务", fill: "#F5F5F4", fontSize: 15, fontWeight: "bold" }));
      g.add(new Line({ points: [100, 366, 420, 366], stroke: "#E2E8F0", strokeWidth: 3 }));
      g.add(new Text({ x: 205, y: 378, text: "你摸到的上限", fill: "#CBD5E1", fontSize: 14, fontWeight: "bold" }));

      g.add(new Path({
        path: "M 455 312 C 445 230, 480 165, 558 142",
        stroke: "#E07A5F",
        strokeWidth: 2.5,
      }));
      g.add(new Path({
        path: "M 546 138 L 560 141 L 551 153",
        stroke: "#E07A5F",
        strokeWidth: 2.5,
      }));
      g.add(new Text({ x: 438, y: 248, text: "你给的\n任务", fill: "#E07A5F", fontSize: 14, fontWeight: "bold" }));

      g.add(new Text({ x: 685, y: 112, text: "超级智能版本", fill: "#E07A5F", fontSize: 16, fontWeight: "bold" }));
      g.add(new Line({ points: [570, 140, 910, 140], stroke: "#E07A5F", strokeWidth: 3 }));

      g.add(new Rect({
        x: 590,
        y: 148,
        width: 300,
        height: 52,
        fill: "rgba(224, 122, 95, 0.25)",
        stroke: "#E07A5F",
        strokeWidth: 2,
        cornerRadius: 6,
      }));
      g.add(new Text({ x: 724, y: 166, text: "业务", fill: "#F4A261", fontSize: 15, fontWeight: "bold" }));

      const solidTiers = [
        { label: "产品", y: 208, h: 46, w: 272, x: 604 },
        { label: "功能", y: 262, h: 42, w: 244, x: 618 },
        { label: "小任务", y: 312, h: 42, w: 216, x: 632 },
      ];
      solidTiers.forEach((t) => {
        g.add(new Rect({
          x: t.x,
          y: t.y,
          width: t.w,
          height: t.h,
          fill: "#292524",
          stroke: "#E7E5E4",
          strokeWidth: 2,
          cornerRadius: 6,
        }));
        g.add(new Text({
          x: t.x + t.w / 2 - (t.label.length * 7),
          y: t.y + t.h / 2 - 8,
          text: t.label,
          fill: "#F5F5F4",
          fontSize: 14,
          fontWeight: "bold",
        }));
      });

      g.add(new Line({ points: [570, 362, 910, 362], stroke: "#E2E8F0", strokeWidth: 3 }));
      g.add(new Text({ x: 685, y: 376, text: "你摸到的上限", fill: "#CBD5E1", fontSize: 14, fontWeight: "bold" }));
    },
  },
  {
    index: 3,
    actIndex: 1,
    actTitle: "第一幕 · 重新定义问题：为什么 3x 远远不够",
    chapter: "第一幕 · 图 03｜印刷机历史隐喻",
    title: "图 03｜印刷机（海量印出来的） vs 分辨好书（验证过的）",
    subtitle: "印刷机出现几十年后，书就便宜了；分辨好书，又花了两百多年",
    accent: "#E07A5F",
    takeaway: "印刷机出现几十年后，书就便宜了。分辨好书，又花了两百多年。",
    render: (g) => {
      g.add(new Rect({ x: 112, y: 332, width: 256, height: 18, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      g.add(new Line({ points: [140, 148, 140, 332], stroke: "#E2E8F0", strokeWidth: 2.5 }));
      g.add(new Line({ points: [340, 148, 340, 332], stroke: "#E2E8F0", strokeWidth: 2.5 }));
      g.add(new Rect({ x: 120, y: 126, width: 240, height: 22, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      g.add(new Line({ points: [240, 148, 240, 246], stroke: "#E2E8F0", strokeWidth: 2.5 }));
      for (let i = 0; i < 8; i++) {
        const sy = 158 + i * 10;
        g.add(new Line({ points: [232, sy - 3, 248, sy + 3], stroke: "#E2E8F0", strokeWidth: 1.8 }));
      }
      g.add(new Line({ points: [240, 198, 366, 174], stroke: "#E2E8F0", strokeWidth: 2.2 }));
      g.add(new Ellipse({ x: 365, y: 166, width: 15, height: 15, fill: "#0F172A", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      g.add(new Rect({ x: 184, y: 246, width: 112, height: 16, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2 }));
      g.add(new Rect({ x: 170, y: 288, width: 140, height: 14, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2 }));
      g.add(new Line({ points: [140, 314, 340, 314], stroke: "#E2E8F0", strokeWidth: 2 }));
      g.add(new Text({ x: 212, y: 366, text: "印刷机", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));

      for (let i = 0; i < 16; i++) {
        const py = 166 + i * 11;
        const offset = (i % 3 - 1) * 4;
        g.add(new Path({
          path: `M ${478 + offset} ${py} L ${626 + offset} ${py} L ${636 + offset} ${py + 8} L ${488 + offset} ${py + 8} Z`,
          fill: "#1E293B",
          stroke: "#E2E8F0",
          strokeWidth: 1.8,
        }));
      }
      g.add(new Text({ x: 520, y: 366, text: "印出来的", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));

      g.add(new Path({
        path: "M 672 268 Q 714 246 756 266",
        stroke: "#CBD5E1",
        strokeWidth: 2.2,
      }));
      g.add(new Path({
        path: "M 747 259 L 758 267 L 745 271",
        stroke: "#CBD5E1",
        strokeWidth: 2.2,
      }));

      g.add(new Path({
        path: "M 806 238 L 822 258 L 856 214",
        stroke: "#E07A5F",
        strokeWidth: 4.5,
      }));
      for (let i = 0; i < 3; i++) {
        const py = 314 + i * 11;
        const offset = (i % 2) * 3;
        g.add(new Path({
          path: `M ${768 + offset} ${py} L ${896 + offset} ${py} L ${904 + offset} ${py + 8} L ${776 + offset} ${py + 8} Z`,
          fill: "rgba(224, 122, 95, 0.25)",
          stroke: "#E2E8F0",
          strokeWidth: 2,
        }));
      }
      g.add(new Text({ x: 800, y: 366, text: "验证过的", fill: "#E07A5F", fontSize: 16, fontWeight: "bold" }));
    },
  },
  {
    index: 4,
    actIndex: 1,
    actTitle: "第一幕 · 重新定义问题：为什么 3x 远远不够",
    chapter: "第一幕 · 图 04｜工厂电气化隐喻",
    title: "图 04｜1900 年蒸汽主轴老厂房 vs 1920 年代单层独立电机流水线",
    subtitle: "换了新动力却不改工厂布局，生产率几乎没涨；按工序重排流程，效率才爆发",
    accent: "#F59E0B",
    takeaway: "10% 是在旧架构里加一块新引擎；10x 是围绕独立小电机重排整条工作流。",
    render: (g) => {
      g.add(new Rect({ x: 44, y: 120, width: 458, height: 292, fill: "#0B1020", stroke: "rgba(245,158,11,0.45)", cornerRadius: 12 }));
      g.add(new Text({ x: 62, y: 136, text: "1900 年代：只把大蒸汽机换成电动机（主轴与多层未改）", fill: "#FBBF24", fontSize: 13, fontWeight: "bold" }));
      g.add(new Rect({ x: 66, y: 174, width: 64, height: 210, fill: "#F59E0B", cornerRadius: 8 }));
      g.add(new Text({ x: 74, y: 260, text: "大电机", fill: "#090D16", fontSize: 13, fontWeight: "bold" }));
      g.add(new Line({ points: [130, 278, 476, 278], stroke: "#F59E0B", strokeWidth: 5 }));
      for (let r = 0; r < 2; r++) {
        const yy = r === 0 ? 178 : 316;
        for (let c = 0; c < 3; c++) {
          const xx = 162 + c * 106;
          g.add(new Rect({ x: xx, y: yy, width: 86, height: 56, fill: "#1E293B", stroke: "#64748B", cornerRadius: 6 }));
          g.add(new Text({ x: xx + 14, y: yy + 20, text: `工位 #${r * 3 + c + 1}`, fill: "#CBD5E1", fontSize: 12 }));
          g.add(new Line({ points: [xx + 43, yy + (r === 0 ? 56 : 0), xx + 43, 278], stroke: "#94A3B8", strokeWidth: 2 }));
        }
      }

      g.add(new Rect({ x: 538, y: 120, width: 458, height: 292, fill: "#0B1020", stroke: "rgba(52,211,153,0.45)", cornerRadius: 12 }));
      g.add(new Text({ x: 556, y: 136, text: "1920 年代：独立小电机 + 单层按工序直线排布（效率跃迁）", fill: "#34D399", fontSize: 13, fontWeight: "bold" }));
      const flow = ["目标/边界", "并行约束", "Agent生成", "自动检查", "决策删减"];
      flow.forEach((f, i) => {
        const fx = 556 + i * 86;
        g.add(new Rect({ x: fx, y: 205, width: 74, height: 126, fill: "#1E293B", stroke: "#34D399", strokeWidth: 1.5, cornerRadius: 8 }));
        g.add(new Text({ x: fx + 8, y: 256, width: 58, text: f, fill: "#F8FAFC", fontSize: 12, fontWeight: "bold" }));
        if (i < flow.length - 1) {
          g.add(new Line({ points: [fx + 74, 268, fx + 86, 268], stroke: "#34D399", strokeWidth: 2.5 }));
        }
      });
    },
  },

  // ==================== 第二幕：打破保守估算与重排工程流程（图 05 - 图 09） ====================
  {
    index: 5,
    actIndex: 2,
    actTitle: "第二幕 · 打破保守估算与重排工程流程",
    chapter: "第二幕 · 图 05｜双重保守锁",
    title: "图 05｜你正在越过的两层保守估算",
    subtitle: "第一层：你只派小活的习惯判断；第二层：模型从人类文本学来的谨慎",
    accent: "#A78BFA",
    takeaway: "假装 Agent 是超级智能（配上明确目标、护栏和检查），才能测出真实能力天花板。",
    render: (g) => {
      g.add(new Rect({ x: 60, y: 120, width: 920, height: 290, fill: "rgba(167,139,250,0.08)", stroke: "#A78BFA", strokeWidth: 2, cornerRadius: 14 }));
      g.add(new Text({ x: 84, y: 136, text: "外层真实天花板：现有模型（如 Opus / GPT-5.4 / Gemini 3.1）在护栏下的真实能力", fill: "#A78BFA", fontSize: 14, fontWeight: "bold" }));

      g.add(new Rect({ x: 110, y: 174, width: 820, height: 214, fill: "rgba(245,158,11,0.1)", stroke: "#F59E0B", strokeWidth: 1.5, cornerRadius: 12 }));
      g.add(new Text({ x: 134, y: 190, text: "第二层锁：模型自身的保守估算（从人类慢工出细活文本里学来的谨慎预期）", fill: "#FBBF24", fontSize: 14, fontWeight: "bold" }));

      g.add(new Rect({ x: 160, y: 228, width: 720, height: 136, fill: "#1E293B", stroke: "#FB7185", strokeWidth: 1.5, cornerRadius: 10 }));
      g.add(new Text({ x: 184, y: 248, text: "第一层锁：你的习惯性保守估算（只派小修小补 → 永远看不到它能独立端掉大模块）", fill: "#FB7185", fontSize: 14, fontWeight: "bold" }));
      g.add(new Text({ x: 184, y: 292, width: 672, text: "破局动作：给出清晰目标 + 自动化检查护栏 → 让实测结果（而不是主观胆怯）告诉你边界在哪。", fill: "#F8FAFC", fontSize: 14 }));
    },
  },
  {
    index: 6,
    actIndex: 2,
    actTitle: "第二幕 · 打破保守估算与重排工程流程",
    chapter: "第二幕 · 图 06｜工程品质四道门",
    title: "图 06｜测试能跑过只是起点：工程品质四道门",
    subtitle: "不让模型在模糊地方瞎猜，把隐性标准变成可自动执行的检查",
    accent: "#38BDF8",
    takeaway: "写错、漏边界或留下一堆难维护代码，只靠“单测全绿”根本拦不住。",
    render: (g) => {
      const gates = [
        { num: "Gate 1", title: "测试通过（底线）", desc: "单元测试与类型检查能跑通", color: "#64748B" },
        { num: "Gate 2", title: "对准预期（Spec）", desc: "功能严格匹配业务意图，不靠猜", color: "#38BDF8" },
        { num: "Gate 3", title: "边界与异常处理", desc: "空状态、并发冲突、权限越界", color: "#34D399" },
        { num: "Gate 4", title: "安全性能与可维护性", desc: "无注入风险、无冗余代码债务", color: "#F59E0B" },
      ];
      gates.forEach((gt, i) => {
        const gx = 56 + i * 238;
        g.add(new Rect({ x: gx, y: 130, width: 218, height: 270, fill: "#111827", stroke: gt.color, strokeWidth: 2, cornerRadius: 12 }));
        g.add(new Text({ x: gx + 18, y: 152, text: gt.num, fill: gt.color, fontSize: 13, fontWeight: "bold" }));
        g.add(new Text({ x: gx + 18, y: 182, width: 182, text: gt.title, fill: "#F8FAFC", fontSize: 17, fontWeight: "bold" }));
        g.add(new Text({ x: gx + 18, y: 238, width: 182, text: gt.desc, fill: "#CBD5E1", fontSize: 14 }));
      });
    },
  },
  {
    index: 7,
    actIndex: 2,
    actTitle: "第二幕 · 打破保守估算与重排工程流程",
    chapter: "第二幕 · 图 07｜供应链节奏隐喻",
    title: "图 07｜帝国大厦十三个月封顶：材料都是要用的时候正好送到",
    subtitle: "钢材按时运到 · 每周往上盖好几层 · 速度是计划与供应链咬合的属性",
    accent: "#E07A5F",
    takeaway: "帝国大厦大约用了十三个月。材料都是要用的时候正好送到。",
    render: (g) => {
      g.add(new Line({ points: [140, 392, 910, 392], stroke: "#CBD5E1", strokeWidth: 2.5 }));
      g.add(new Rect({ x: 196, y: 350, width: 42, height: 34, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      g.add(new Rect({ x: 238, y: 368, width: 128, height: 16, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      [194, 244, 344].forEach((wx) => {
        g.add(new Ellipse({ x: wx, y: 378, width: 16, height: 16, fill: "#0F172A", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      });
      [352, 358, 364].forEach((sy) => {
        g.add(new Line({ points: [244, sy, 360, sy], stroke: "#E07A5F", strokeWidth: 3.2 }));
      });
      g.add(new Text({ x: 248, y: 326, text: "钢材按时运到", fill: "#E07A5F", fontSize: 15, fontWeight: "bold" }));

      const baseX = 412;
      const baseY = 232;
      const baseW = 224;
      const baseH = 160;
      g.add(new Rect({ x: baseX, y: baseY, width: baseW, height: baseH, fill: "rgba(30, 41, 59, 0.45)", stroke: "#E2E8F0", strokeWidth: 2.2 }));

      const cols = 8;
      const rows = 8;
      for (let c = 1; c < cols; c++) {
        const vx = baseX + (baseW / cols) * c;
        g.add(new Line({ points: [vx, baseY, vx, baseY + baseH], stroke: "#94A3B8", strokeWidth: 1.5 }));
      }
      for (let r = 1; r < rows; r++) {
        const hy = baseY + (baseH / rows) * r;
        g.add(new Line({ points: [baseX, hy, baseX + baseW, hy], stroke: "#94A3B8", strokeWidth: 1.5 }));
      }
      for (let c = 0; c < cols; c++) {
        const sx = baseX + (baseW / cols) * c;
        const ex = sx + baseW / cols;
        g.add(new Line({ points: [sx, baseY + baseH, ex, baseY + baseH - baseH / rows], stroke: "#64748B", strokeWidth: 1.4 }));
      }

      const upperX = 448;
      const upperW = 152;
      const upperTopY = 186;
      g.add(new Rect({ x: upperX, y: upperTopY, width: upperW, height: 46, fill: "rgba(30, 41, 59, 0.45)", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      for (let r = 1; r < 3; r++) {
        const hy = upperTopY + (46 / 3) * r;
        g.add(new Line({ points: [upperX, hy, upperX + upperW, hy], stroke: "#94A3B8", strokeWidth: 1.5 }));
      }

      const uCols = 6;
      for (let c = 0; c <= uCols; c++) {
        const vx = upperX + (upperW / uCols) * c;
        g.add(new Line({ points: [vx, 142, vx, 232], stroke: "#E2E8F0", strokeWidth: 1.8 }));
      }

      g.add(new Line({ points: [554, 114, 554, 142], stroke: "#E2E8F0", strokeWidth: 2 }));
      g.add(new Path({
        path: "M 484 126 L 554 114 L 554 126 Z",
        fill: "#1E293B",
        stroke: "#E2E8F0",
        strokeWidth: 2,
      }));
      g.add(new Line({ points: [492, 126, 492, 162], stroke: "#E2E8F0", strokeWidth: 1.8 }));
      g.add(new Line({ points: [466, 162, 518, 162], stroke: "#E07A5F", strokeWidth: 3.8 }));

      g.add(new Text({ x: 706, y: 172, text: "每周往上\n盖好几层", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold", lineHeight: 24 }));
    },
  },
  {
    index: 8,
    actIndex: 2,
    actTitle: "第二幕 · 打破保守估算与重排工程流程",
    chapter: "第二幕 · 图 08｜工期除以 30 思想实验",
    title: "图 08｜把工期除以 30：三个月压成三天（企业 SSO 案例）",
    subtitle: "不是盲目立军令状，而是瞬间把卡住你的地方暴露在阳光下",
    accent: "#F59E0B",
    takeaway: "接企业 SSO，Agent 写协议代码只要几个小时；真正卡住三天的是安全评审、客户对接与验证。",
    render: (g) => {
      g.add(new Rect({ x: 56, y: 125, width: 928, height: 64, fill: "#1E293B", cornerRadius: 10 }));
      g.add(new Text({ x: 76, y: 147, text: "原估算：90 天（3 个月）   ÷ 30   →   实验目标：3 天（72 小时）", fill: "#FBBF24", fontSize: 18, fontWeight: "bold" }));

      const parts = [
        { t: "0 - 4 小时：Agent 编码", d: "SAML/OIDC 协议接入与配置脚手架", c: "#38BDF8" },
        { t: "第 1 - 2 天：真外部约束", d: "安全合规评审 + 客户 IT 联调（需提前启动）", c: "#FB7185" },
        { t: "第 2 - 3 天：沙箱验证", d: "自动化测试替代人工点点点验收", c: "#34D399" },
      ];
      parts.forEach((p, i) => {
        const px = 56 + i * 316;
        g.add(new Rect({ x: px, y: 215, width: 296, height: 185, fill: "#111827", stroke: p.c, strokeWidth: 1.5, cornerRadius: 12 }));
        g.add(new Text({ x: px + 18, y: 238, width: 260, text: p.t, fill: p.c, fontSize: 16, fontWeight: "bold" }));
        g.add(new Text({ x: px + 18, y: 282, width: 260, text: p.d, fill: "#E2E8F0", fontSize: 14 }));
      });
    },
  },
  {
    index: 9,
    actIndex: 2,
    actTitle: "第二幕 · 打破保守估算与重排工程流程",
    chapter: "第二幕 · 图 09｜三类约束拆分",
    title: "图 09｜工期 ÷ 30 后的三类约束拆分图",
    subtitle: "真外部约束提前并行 · 继承来的假流程砍掉 · 缺失验证补齐",
    accent: "#34D399",
    takeaway: "速度是计划的属性——把时间花在消灭假流程与补全验证上，而不是逼模型写更快。",
    render: (g) => {
      const cols = [
        { head: "① 真外部约束", action: "动作：今天提前并行启动", list: "• 法律与安全审核\n• 第三方/客户配合\n• 物理交付周期", color: "#34D399" },
        { head: "② 继承来的假流程", action: "动作：果断简化或砍掉", list: "• 慢工程时代的周会审批\n• 冗余文档盖章链条\n• 习惯性缓冲排期", color: "#F59E0B" },
        { head: "③ 缺失的验证", action: "动作：先搭自动检查再冲", list: "• 缺失的端到端测试\n• 模糊的验收定义\n• 缺灰度与回滚开关", color: "#38BDF8" },
      ];
      cols.forEach((c, i) => {
        const cx = 56 + i * 316;
        g.add(new Rect({ x: cx, y: 124, width: 296, height: 285, fill: "#0B1020", stroke: c.color, strokeWidth: 1.5, cornerRadius: 12 }));
        g.add(new Text({ x: cx + 18, y: 144, text: c.head, fill: c.color, fontSize: 17, fontWeight: "bold" }));
        g.add(new Text({ x: cx + 18, y: 176, text: c.action, fill: "#F8FAFC", fontSize: 13, fontWeight: "bold" }));
        g.add(new Text({ x: cx + 18, y: 218, width: 260, text: c.list, fill: "#CBD5E1", fontSize: 14, lineHeight: 28 }));
      });
    },
  },

  // ==================== 第三幕：产品野心——分清真速度与代码库存，用漏斗快速筛选（图 10 - 图 13） ====================
  {
    index: 10,
    actIndex: 3,
    actTitle: "第三幕 · 产品野心：分清真速度与代码库存，用漏斗快速筛选",
    chapter: "第三幕 · 图 10｜Backlog 四象限分诊（原图重绘）",
    title: "图 10｜按风险高低、好不好验证，给 Backlog 分四类",
    subtitle: "低风险好验证直接「批量做」；高风险难验证必须「你亲自上」",
    accent: "#E07A5F",
    takeaway: "按风险高低、好不好验证，给 backlog 分四类。",
    render: (g) => {
      // 列标题：好验证 / 难验证
      g.add(new Text({ x: 422, y: 116, text: "好验证", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));
      g.add(new Text({ x: 702, y: 116, text: "难验证", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));

      // 行标题：低风险 / 高风险
      g.add(new Text({ x: 186, y: 204, text: "低风险", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));
      g.add(new Text({ x: 186, y: 334, text: "高风险", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));

      // 2×2 四象限外框与十字分割线
      const qX = 304;
      const qY = 148;
      const qW = 560;
      const qH = 252;
      g.add(new Rect({ x: qX, y: qY, width: qW, height: qH, fill: "rgba(15, 23, 42, 0.55)", stroke: "#E2E8F0", strokeWidth: 2.2, cornerRadius: 4 }));
      g.add(new Line({ points: [qX + qW / 2, qY, qX + qW / 2, qY + qH], stroke: "#E2E8F0", strokeWidth: 2 }));
      g.add(new Line({ points: [qX, qY + qH / 2, qX + qW, qY + qH / 2], stroke: "#E2E8F0", strokeWidth: 2 }));

      // 左上象限：低风险 + 好验证 → 12 个小方框（2 行 × 6 列） + 批量做
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 6; c++) {
          g.add(new Rect({
            x: qX + 26 + c * 39,
            y: qY + 18 + r * 30,
            width: 30,
            height: 22,
            fill: "#1E293B",
            stroke: "#E2E8F0",
            strokeWidth: 1.6,
            cornerRadius: 2,
          }));
        }
      }
      g.add(new Text({ x: qX + 116, y: qY + 92, text: "批量做", fill: "#E07A5F", fontSize: 16, fontWeight: "bold" }));

      // 右上象限：低风险 + 难验证 → 2 实框 + 1 虚线框 + 小范围发，盯着看
      for (let c = 0; c < 3; c++) {
        const isDashed = c === 2;
        g.add(new Rect({
          x: qX + qW / 2 + 78 + c * 42,
          y: qY + 34,
          width: 32,
          height: 24,
          fill: isDashed ? "transparent" : "#1E293B",
          stroke: isDashed ? "#64748B" : "#E2E8F0",
          strokeWidth: 1.6,
          dashPattern: isDashed ? [4, 4] : undefined,
          cornerRadius: 2,
        }));
      }
      g.add(new Text({ x: qX + qW / 2 + 76, y: qY + 92, text: "小范围发，盯着看", fill: "#CBD5E1", fontSize: 15, fontWeight: "bold" }));

      // 左下象限：高风险 + 好验证 → 3 个方框 + 3 个对勾 + 看证据
      for (let c = 0; c < 3; c++) {
        const bx = qX + 78 + c * 44;
        const by = qY + qH / 2 + 22;
        g.add(new Rect({
          x: bx,
          y: by,
          width: 32,
          height: 24,
          fill: "#1E293B",
          stroke: "#E2E8F0",
          strokeWidth: 1.6,
          cornerRadius: 2,
        }));
        g.add(new Path({
          path: `M ${bx + 8} ${by + 38} L ${bx + 14} ${by + 45} L ${bx + 26} ${by + 31}`,
          stroke: "#E2E8F0",
          strokeWidth: 2,
        }));
      }
      g.add(new Text({ x: qX + 116, y: qY + qH / 2 + 92, text: "看证据", fill: "#CBD5E1", fontSize: 15, fontWeight: "bold" }));

      // 右下象限：高风险 + 难验证 → 赤陶色大卡片窗口 + 你亲自上
      const cardX = qX + qW / 2 + 102;
      const cardY = qY + qH / 2 + 18;
      g.add(new Rect({
        x: cardX,
        y: cardY,
        width: 76,
        height: 54,
        fill: "rgba(224, 122, 95, 0.28)",
        stroke: "#E07A5F",
        strokeWidth: 2.2,
        cornerRadius: 4,
      }));
      g.add(new Line({ points: [cardX, cardY + 13, cardX + 76, cardY + 13], stroke: "#E07A5F", strokeWidth: 1.8 }));
      g.add(new Text({ x: qX + qW / 2 + 108, y: qY + qH / 2 + 92, text: "你亲自上", fill: "#E07A5F", fontSize: 16, fontWeight: "bold" }));
    },
  },
  {
    index: 11,
    actIndex: 3,
    actTitle: "第三幕 · 产品野心：分清真速度与代码库存，用漏斗快速筛选",
    chapter: "第三幕 · 图 11｜货架上的代码库存（原图重绘）",
    title: "图 11｜做完了却没发出去的活，就是库存",
    subtitle: "三层货架堆满打包封箱的未上线功能，中间那箱永远卡在待发状态",
    accent: "#E07A5F",
    takeaway: "做完了却没发出去的活，就是库存。",
    render: (g) => {
      // 货架外立柱与三层隔板 + 地面线
      const rackX = 246;
      const rackW = 448;
      const topY = 122;
      const bottomY = 392;
      g.add(new Line({ points: [190, bottomY, 850, bottomY], stroke: "#CBD5E1", strokeWidth: 2.5 }));
      g.add(new Line({ points: [rackX, topY, rackX, bottomY], stroke: "#E2E8F0", strokeWidth: 2.5 }));
      g.add(new Line({ points: [rackX + rackW, topY, rackX + rackW, bottomY], stroke: "#E2E8F0", strokeWidth: 2.5 }));

      const shelfYs = [208, 300, bottomY];
      shelfYs.forEach((sy) => {
        g.add(new Line({ points: [rackX, sy, rackX + rackW, sy], stroke: "#E2E8F0", strokeWidth: 2.4 }));
      });

      // 顶层 6 个纸箱
      const topBoxes = [
        { w: 58, h: 48 },
        { w: 62, h: 62 },
        { w: 68, h: 44 },
        { w: 64, h: 56 },
        { w: 54, h: 40 },
        { w: 58, h: 50 },
      ];
      let curX = rackX + 14;
      topBoxes.forEach((b) => {
        const by = shelfYs[0] - b.h - 2;
        g.add(new Rect({ x: curX, y: by, width: b.w, height: b.h, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 1.8, cornerRadius: 2 }));
        g.add(new Line({ points: [curX + b.w / 2, by, curX + b.w / 2, by + 13], stroke: "#E2E8F0", strokeWidth: 1.6 }));
        curX += b.w + 11;
      });

      // 中层 5 个纸箱（第 3 个为赤陶色高亮库存箱）
      const midBoxes = [
        { w: 84, h: 54, highlight: false },
        { w: 58, h: 42, highlight: false },
        { w: 72, h: 68, highlight: true },
        { w: 60, h: 46, highlight: false },
        { w: 102, h: 58, highlight: false },
      ];
      curX = rackX + 14;
      midBoxes.forEach((b) => {
        const by = shelfYs[1] - b.h - 2;
        g.add(new Rect({
          x: curX,
          y: by,
          width: b.w,
          height: b.h,
          fill: b.highlight ? "rgba(224, 122, 95, 0.32)" : "#1E293B",
          stroke: b.highlight ? "#E07A5F" : "#E2E8F0",
          strokeWidth: b.highlight ? 2.2 : 1.8,
          cornerRadius: 2,
        }));
        g.add(new Line({
          points: [curX + b.w / 2, by, curX + b.w / 2, by + 14],
          stroke: b.highlight ? "#E07A5F" : "#E2E8F0",
          strokeWidth: 1.8,
        }));
        curX += b.w + 11;
      });

      // 底层 5 个纸箱
      const botBoxes = [
        { w: 60, h: 62 },
        { w: 86, h: 52 },
        { w: 70, h: 72 },
        { w: 76, h: 58 },
        { w: 86, h: 66 },
      ];
      curX = rackX + 14;
      botBoxes.forEach((b) => {
        const by = shelfYs[2] - b.h - 2;
        g.add(new Rect({ x: curX, y: by, width: b.w, height: b.h, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 1.8, cornerRadius: 2 }));
        g.add(new Line({ points: [curX + b.w / 2, by, curX + b.w / 2, by + 14], stroke: "#E2E8F0", strokeWidth: 1.6 }));
        curX += b.w + 10;
      });

      // 右侧注释：库存 / 做完了，没发出去
      g.add(new Text({ x: 736, y: 214, text: "库存", fill: "#E07A5F", fontSize: 17, fontWeight: "bold" }));
      g.add(new Text({ x: 736, y: 248, text: "做完了，\n没发出去", fill: "#CBD5E1", fontSize: 15, lineHeight: 24 }));
    },
  },
  {
    index: 12,
    actIndex: 3,
    actTitle: "第三幕 · 产品野心：分清真速度与代码库存，用漏斗快速筛选",
    chapter: "第三幕 · 图 12｜四层原型筛选漏斗（原图重绘）",
    title: "图 12｜做 10 个 → 内部试用剩 5 个 → 小批用户 2～3 个 → 1 个上 A/B",
    subtitle: "大多数想法在最上面两步就被砍掉了：内部试用和五人测试",
    accent: "#E07A5F",
    takeaway: "大多数想法在最上面两步就被砍掉了：内部试用和五人测试。",
    render: (g) => {
      const tiers = [
        { label: "做 10 个", count: 10, y: 124, boxW: 38, boxH: 30, gap: 10, highlight: false },
        { label: "内部试用后剩 5 个", count: 5, y: 204, boxW: 38, boxH: 30, gap: 10, highlight: false },
        { label: "2 到 3 个给一小批用户", count: 3, y: 284, boxW: 38, boxH: 30, gap: 10, highlight: false },
        { label: "1 个上 A/B 测试", count: 1, y: 362, boxW: 40, boxH: 32, gap: 0, highlight: true },
      ];

      const centerX = 640;

      tiers.forEach((t, idx) => {
        g.add(new Text({ x: 170, y: t.y + 7, text: t.label, fill: t.highlight ? "#E07A5F" : "#CBD5E1", fontSize: 15, fontWeight: "bold" }));

        const rowW = t.count * t.boxW + (t.count - 1) * t.gap;
        const startX = centerX - rowW / 2;

        for (let i = 0; i < t.count; i++) {
          const bx = startX + i * (t.boxW + t.gap);
          g.add(new Rect({
            x: bx,
            y: t.y,
            width: t.boxW,
            height: t.boxH,
            fill: t.highlight ? "rgba(224, 122, 95, 0.32)" : "#1E293B",
            stroke: t.highlight ? "#E07A5F" : "#E2E8F0",
            strokeWidth: t.highlight ? 2.2 : 1.8,
            cornerRadius: 3,
          }));
          g.add(new Line({
            points: [bx, t.y + 8, bx + t.boxW, t.y + 8],
            stroke: t.highlight ? "#E07A5F" : "#E2E8F0",
            strokeWidth: 1.5,
          }));
        }

        // 漏斗斜向虚线引导线
        if (idx < tiers.length - 1) {
          const next = tiers[idx + 1];
          const nextW = next.count * next.boxW + (next.count - 1) * next.gap;
          const nextStartX = centerX - nextW / 2;
          g.add(new Line({
            points: [startX - 8, t.y + t.boxH + 8, nextStartX - 10, next.y - 6],
            stroke: "#E07A5F",
            strokeWidth: 1.8,
            dashPattern: [6, 5],
          }));
          g.add(new Line({
            points: [startX + rowW + 8, t.y + t.boxH + 8, nextStartX + nextW + 10, next.y - 6],
            stroke: "#E07A5F",
            strokeWidth: 1.8,
            dashPattern: [6, 5],
          }));
        }
      });
    },
  },
  {
    index: 13,
    actIndex: 3,
    actTitle: "第三幕 · 产品野心：分清真速度与代码库存，用漏斗快速筛选",
    chapter: "第三幕 · 图 13｜学习实验 vs 长期维护",
    title: "图 13｜代码便宜，但维护、承诺与关停日很贵",
    subtitle: "区分“为学习而做”与“为长期维护而做”，上线前定好关停日期",
    accent: "#F59E0B",
    takeaway: "每加一个正式功能，都要陪它走好几年；实验到期没达到留存指标，默认直接砍掉。",
    render: (g) => {
      g.add(new Rect({ x: 56, y: 132, width: 440, height: 265, fill: "#111827", stroke: "#38BDF8", strokeWidth: 1.5, cornerRadius: 12 }));
      g.add(new Text({ x: 78, y: 154, text: "路径 A：为学习而做（轻量实验）", fill: "#38BDF8", fontSize: 16, fontWeight: "bold" }));
      g.add(new Text({ x: 78, y: 196, width: 396, text: "• 实验范围压到最小\n• 上线前写死成功指标（如 30 天留存）\n• 预设明确「关停日期」：到期不达标默认下线", fill: "#E2E8F0", fontSize: 14, lineHeight: 30 }));

      g.add(new Rect({ x: 544, y: 132, width: 440, height: 265, fill: "#111827", stroke: "#FB7185", strokeWidth: 1.5, cornerRadius: 12 }));
      g.add(new Text({ x: 566, y: 154, text: "路径 B：为维护而做（正式承诺）", fill: "#FB7185", fontSize: 16, fontWeight: "bold" }));
      g.add(new Text({ x: 566, y: 196, width: 396, text: "• 承担长期兼容、安全修复与文档成本\n• 占满用户界面注意力与认知负担\n• 只有跨过验证漏斗的赢家才配进入此区", fill: "#E2E8F0", fontSize: 14, lineHeight: 30 }));
    },
  },

  // ==================== 第四幕：业务野心与度量纪律——零要一个一个挣（图 14 - 图 15） ====================
  {
    index: 14,
    actIndex: 4,
    actTitle: "第四幕 · 业务野心与度量纪律：每个零都得挣来",
    chapter: "第四幕 · 图 14｜「新团队视角」思想实验（原图重绘）",
    title: "图 14｜走出门，再走回来，问自己：换一支新团队会做什么？",
    subtitle: "跳出沉没成本与历史包袱，用全新接盘者的眼睛审视现在的桌面",
    accent: "#E07A5F",
    takeaway: "走出门，再走回来，问自己：换一支新团队会做什么？",
    render: (g) => {
      g.add(new Text({ x: 422, y: 118, text: "换一支新团队，会做什么？", fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));

      // 地面线
      g.add(new Line({ points: [160, 384, 880, 384], stroke: "#CBD5E1", strokeWidth: 2.5 }));

      // 左侧小工作台 + 桌面物品（带四根天线/小柱的方块）
      g.add(new Line({ points: [176, 336, 304, 336], stroke: "#E2E8F0", strokeWidth: 2.5 }));
      g.add(new Rect({ x: 192, y: 336, width: 96, height: 48, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2 }));
      g.add(new Rect({ x: 216, y: 310, width: 48, height: 26, fill: "#1E293B", stroke: "#E2E8F0", strokeWidth: 2 }));
      [224, 234, 246, 256].forEach((px) => {
        g.add(new Line({ points: [px, 302, px, 310], stroke: "#E2E8F0", strokeWidth: 1.8 }));
      });

      // 中间半开的门框与门扇
      g.add(new Rect({ x: 454, y: 168, width: 124, height: 216, fill: "#0F172A", stroke: "#E2E8F0", strokeWidth: 2.2 }));
      g.add(new Path({
        path: "M 578 168 L 614 182 L 614 374 L 578 384 Z",
        fill: "rgba(224, 122, 95, 0.16)",
        stroke: "#E2E8F0",
        strokeWidth: 2.2,
      }));
      // 门把手圆环
      g.add(new Ellipse({ x: 598, y: 278, width: 10, height: 10, fill: "#0F172A", stroke: "#E2E8F0", strokeWidth: 2 }));

      // 上方黑色箭头：走出去（穿过门向右）
      g.add(new Line({ points: [326, 248, 746, 248], stroke: "#E2E8F0", strokeWidth: 2.4 }));
      g.add(new Path({ path: "M 736 240 L 748 248 L 736 256", stroke: "#E2E8F0", strokeWidth: 2.4 }));
      g.add(new Text({ x: 644, y: 218, text: "走出去", fill: "#CBD5E1", fontSize: 15, fontWeight: "bold" }));

      // 右侧赤陶色 U 型回转折返箭头：再走回来（穿过门向左指向工作台）
      g.add(new Path({
        path: "M 748 248 C 804 248, 804 306, 748 306 L 326 306",
        stroke: "#E07A5F",
        strokeWidth: 2.5,
      }));
      g.add(new Path({ path: "M 338 298 L 326 306 L 338 314", stroke: "#E07A5F", strokeWidth: 2.5 }));
      g.add(new Text({ x: 644, y: 326, text: "再走回来", fill: "#E07A5F", fontSize: 15, fontWeight: "bold" }));
    },
  },
  {
    index: 15,
    actIndex: 4,
    actTitle: "第四幕 · 业务野心与度量纪律：每个零都得挣来",
    chapter: "第四幕 · 图 15｜回滚率阶梯曲线（原图重绘）",
    title: "图 15｜零要一个一个加，加的时候盯着回滚率",
    subtitle: "跳过了检查直接拉倍数，回滚率一路飙升；补上了检查，曲线才稳贴地面",
    accent: "#E07A5F",
    takeaway: "零要一个一个加，加的时候盯着回滚率。",
    render: (g) => {
      // 坐标轴 L 形主轴
      const originX = 216;
      const originY = 362;
      const topY = 128;
      const rightX = 856;
      g.add(new Line({ points: [originX, topY, originX, originY], stroke: "#E2E8F0", strokeWidth: 2.4 }));
      g.add(new Line({ points: [originX, originY, rightX, originY], stroke: "#E2E8F0", strokeWidth: 2.4 }));
      g.add(new Text({ x: originX + 16, y: topY + 2, text: "回滚率", fill: "#CBD5E1", fontSize: 15, fontWeight: "bold" }));

      // X 轴四个刻度：2x, 5x, 10x, 100x
      const xs = [296, 456, 616, 776];
      const labels = ["2x", "5x", "10x", "100x"];
      labels.forEach((lb, i) => {
        g.add(new Text({ x: xs[i] - 14, y: originY + 18, text: lb, fill: "#CBD5E1", fontSize: 16, fontWeight: "bold" }));
      });

      // 上方赤陶色虚线：「跳过了检查」（回滚率飙升）
      const redYs = [322, 304, 240, 156];
      for (let i = 0; i < xs.length - 1; i++) {
        g.add(new Line({
          points: [xs[i], redYs[i], xs[i + 1], redYs[i + 1]],
          stroke: "#E07A5F",
          strokeWidth: 2.6,
          dashPattern: [6, 5],
        }));
      }
      xs.forEach((px, i) => {
        g.add(new Ellipse({ x: px - 6, y: redYs[i] - 6, width: 12, height: 12, fill: "#0F172A", stroke: "#E07A5F", strokeWidth: 2.4 }));
      });
      g.add(new Text({ x: 616, y: 126, text: "跳过了检查", fill: "#E07A5F", fontSize: 15, fontWeight: "bold" }));

      // 下方浅色实线：「补上了检查」（回滚率平稳低位）
      const solidYs = [322, 316, 313, 309];
      for (let i = 0; i < xs.length - 1; i++) {
        g.add(new Line({
          points: [xs[i], solidYs[i], xs[i + 1], solidYs[i + 1]],
          stroke: "#E2E8F0",
          strokeWidth: 2.4,
        }));
      }
      xs.forEach((px, i) => {
        g.add(new Ellipse({ x: px - 6, y: solidYs[i] - 6, width: 12, height: 12, fill: "#0F172A", stroke: "#E2E8F0", strokeWidth: 2.4 }));
      });
      g.add(new Text({ x: 632, y: 332, text: "补上了检查", fill: "#CBD5E1", fontSize: 15, fontWeight: "bold" }));
    },
  },

  // ==================== 第五幕：明天就能开始的行动闭环（图 16） ====================
  {
    index: 16,
    actIndex: 5,
    actTitle: "第五幕 · 明天就能开始的行动闭环：把机器挪一挪",
    chapter: "第五幕 · 图 16｜IMPOSSIBLE.md 与三步起手式",
    title: "图 16｜维护 IMPOSSIBLE.md，把机器挪一挪：挑一件大任务开始",
    subtitle: "记下能力边界与失败检查，新模型一发布就重跑；先立好检查，再把目标放大十倍",
    accent: "#22D3EE",
    takeaway: "在现有计划里挑出最能看清能力边界的一件事，修好检查、控住回滚，再往下一个零走。",
    render: (g) => {
      const steps = [
        { step: "STEP 1 · 挑任务", title: "挑出拖延的高价值任务", desc: "选出最能暴露真实瓶颈的那件事，不盲目硬烧 Token" },
        { step: "STEP 2 · 立边界", title: "先搭检查与 IMPOSSIBLE.md", desc: "写清验收标准、关停日期与失败检查，新模型发布即重跑" },
        { step: "STEP 3 · 放大野心", title: "目标放大 10x · 盯回滚", desc: "回滚率一升先修检查，稳住后再向 100x 迈出下一个零" },
      ];
      steps.forEach((s, i) => {
        const sx = 56 + i * 316;
        g.add(new Rect({ x: sx, y: 132, width: 296, height: 266, fill: "#111827", stroke: "#22D3EE", strokeWidth: 2, cornerRadius: 14 }));
        g.add(new Text({ x: sx + 20, y: 154, text: s.step, fill: "#22D3EE", fontSize: 13, fontWeight: "bold" }));
        g.add(new Text({ x: sx + 20, y: 182, width: 256, text: s.title, fill: "#F8FAFC", fontSize: 18, fontWeight: "bold" }));
        g.add(new Text({ x: sx + 20, y: 236, width: 256, text: s.desc, fill: "#CBD5E1", fontSize: 14 }));
      });
    },
  },
];

const leafer = new Leafer({
  view: "canvas-wrap",
  type: "draw",
});

const world = new Group();
leafer.add(world);

world.add(
  new Ellipse({
    x: 180,
    y: 80,
    width: 680,
    height: 460,
    fill: {
      type: "radial",
      stops: [
        { offset: 0, color: "rgba(56, 189, 248, 0.12)" },
        { offset: 1, color: "rgba(9, 13, 22, 0)" },
      ],
    },
  })
);

const slideGroups: Group[] = [];

SLIDES.forEach((spec, idx) => {
  const g = new Group({
    x: idx * (SLIDE_W + SLIDE_GAP),
    y: 0,
  });

  const frame = new Rect({
    width: SLIDE_W,
    height: SLIDE_H,
    fill: "#0F172A",
    stroke: "rgba(148, 163, 184, 0.28)",
    strokeWidth: 1.5,
    cornerRadius: 18,
  });

  const topAccent = new Rect({
    x: 0,
    y: 0,
    width: SLIDE_W,
    height: 6,
    fill: spec.accent,
    cornerRadius: [18, 18, 0, 0],
  });

  const chapterBadge = new Text({
    x: 40,
    y: 22,
    text: `${spec.chapter}   （${String(spec.index).padStart(2, "0")} / ${SLIDES.length}）`,
    fill: spec.accent,
    fontSize: 13,
    fontWeight: "bold",
  });

  const titleEl = new Text({
    x: 40,
    y: 48,
    width: SLIDE_W - 80,
    text: spec.title,
    fill: cssColor("--fg", "#F8FAFC"),
    fontSize: 22,
    fontWeight: "bold",
  });

  const subEl = new Text({
    x: 40,
    y: 82,
    width: SLIDE_W - 80,
    text: spec.subtitle,
    fill: cssColor("--muted", "#94A3B8"),
    fontSize: 14,
  });

  const footerBar = new Rect({
    x: 40,
    y: SLIDE_H - 68,
    width: SLIDE_W - 80,
    height: 46,
    fill: "rgba(30, 41, 59, 0.85)",
    cornerRadius: 10,
  });

  const takeawayEl = new Text({
    x: 56,
    y: SLIDE_H - 53,
    width: SLIDE_W - 112,
    text: `原图配文 / 核心洞见：${spec.takeaway}`,
    fill: cssColor("--fg-3", "#E2E8F0"),
    fontSize: 13,
    fontWeight: "bold",
  });

  g.add([frame, topAccent, chapterBadge, titleEl, subEl, footerBar, takeawayEl]);
  spec.render(g, SLIDE_W, SLIDE_H);

  g.on("tap", () => {
    if (viewMode === "grid") {
      setViewMode("single");
      goToSlide(idx);
    }
  });

  world.add(g);
  slideGroups.push(g);
});

const ACTS = [...new Set(SLIDES.map((s) => s.actIndex))];
const actTitleOf = (a: number) => SLIDES.find((s) => s.actIndex === a)!.actTitle;
const actLabels = ACTS.map(() => {
  const t = new Text({
    x: 0,
    y: 0,
    text: "",
    fill: cssColor("--muted", "#94A3B8"),
    fontSize: 13,
    fontWeight: "bold",
    textWrap: "none",
    textOverflow: "ellipsis",
    visible: false,
  });
  leafer.add(t);
  return t;
});

let currentIndex = 0;
let viewMode: "single" | "grid" = "single";
// 矮视口（横屏手机）整墙缩进去只剩 37px 高、点不准：改为按幕翻页，一次一幕
let wallPaged = false;
let hasRendered = false;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const counterEl = document.getElementById("counter")!;
const actIndicatorEl = document.getElementById("act-indicator")!;
const prevBtn = document.getElementById("btn-prev") as HTMLButtonElement;
const nextBtn = document.getElementById("btn-next") as HTMLButtonElement;
const slideTextEl = document.getElementById("slide-text")!;
const srLiveEl = document.getElementById("sr-live")!;
const filmstripEl = document.getElementById("filmstrip")!;
const thumbButtons: HTMLButtonElement[] = [];

const ACT_SHORT: Record<number, string> = {
  1: "第一幕",
  2: "第二幕",
  3: "第三幕",
  4: "第四幕",
  5: "第五幕",
};

let lastAct = 0;
SLIDES.forEach((s, idx) => {
  if (s.actIndex !== lastAct) {
    lastAct = s.actIndex;
    const div = document.createElement("div");
    div.className = "act-divider";
    div.textContent = ACT_SHORT[s.actIndex];
    filmstripEl.appendChild(div);
  }
  const btn = document.createElement("button");
  btn.className = "thumb-btn";
  btn.innerHTML = `<span class="thumb-head"><span class="thumb-num">${String(s.index).padStart(2, "0")}</span><span class="thumb-chapter">· ${s.chapter.split("｜")[1] || ""}</span></span><span class="thumb-name">${s.title.replace(/^图 \d+｜/, "")}</span>`;
  btn.setAttribute("aria-label", `图 ${String(s.index).padStart(2, "0")}：${s.title.replace(/^图 \d+｜/, "")}`);
  btn.addEventListener("click", () => {
    if (viewMode === "grid") setViewMode("single");
    goToSlide(idx);
  });
  filmstripEl.appendChild(btn);
  thumbButtons.push(btn);
});

const summaryEl = document.getElementById("slides-summary")!;
const summaryBoxes: HTMLElement[] = [];
ACTS.forEach((a) => {
  const act = document.createElement("h2");
  act.textContent = actTitleOf(a);
  summaryEl.appendChild(act);
  SLIDES.filter((s) => s.actIndex === a).forEach((s) => {
    const box = document.createElement("div");
    const h = document.createElement("h3");
    h.textContent = s.title;
    const sub = document.createElement("p");
    sub.textContent = s.subtitle;
    const take = document.createElement("p");
    take.textContent = s.takeaway;
    box.append(h, sub, take);
    summaryEl.appendChild(box);
    summaryBoxes[s.index - 1] = box;
  });
});

// 链接只写在顶栏 HTML 里，复制文案直接读 href，改原文地址不用改两处
function anchorHref(id: string) {
  return (document.getElementById(id) as HTMLAnchorElement | null)?.href ?? "";
}

function summaryText() {
  return [
    "《你的野心，才是 agent 的瓶颈》Addy Osmani",
    `原文：${anchorHref("link-original")}`,
    `中文译文：${anchorHref("link-translation")}`,
    "",
    ...ACTS.flatMap((a) => [
      actTitleOf(a),
      ...SLIDES.filter((s) => s.actIndex === a).map((s) => `· ${s.title}\n  ${s.takeaway}`),
      "",
    ]),
  ].join("\n");
}

document.getElementById("btn-copy")?.addEventListener("click", async (e) => {
  const btn = e.currentTarget as HTMLButtonElement;
  const full = btn.querySelector<HTMLElement>(".lbl-full")!;
  const short = btn.querySelector<HTMLElement>(".lbl-short")!;
  const before = [full.textContent, short.textContent];
  try {
    await navigator.clipboard.writeText(summaryText());
    full.textContent = "已复制 16 条";
    short.textContent = "已复制";
    srLiveEl.textContent = `已复制 ${SLIDES.length} 条结论`;
  } catch {
    full.textContent = "复制被浏览器拦截";
    short.textContent = "失败";
    srLiveEl.textContent = "复制被浏览器拦截，请手动全选摘要复制";
  }
  setTimeout(() => {
    full.textContent = before[0];
    short.textContent = before[1];
  }, 1600);
});

function updateUIState() {
  const cur = SLIDES[currentIndex];
  counterEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${SLIDES.length}`;
  actIndicatorEl.textContent = cur.actTitle;
  thumbButtons.forEach((b, i) => {
    b.classList.toggle("active", i === currentIndex);
    if (i === currentIndex) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  });
  // 到头就把按钮关掉：还在亮着的按钮点了没反应，比灰着更让人怀疑
  const paged = viewMode === "grid" && wallPaged;
  prevBtn.disabled = paged ? SLIDES[currentIndex].actIndex === ACTS[0] : currentIndex === 0;
  nextBtn.disabled = paged
    ? SLIDES[currentIndex].actIndex === ACTS[ACTS.length - 1]
    : currentIndex === SLIDES.length - 1;
  thumbButtons[currentIndex]?.scrollIntoView({
    behavior: !hasRendered || reduceMotion.matches ? "auto" : "smooth",
    inline: "center",
    block: "nearest",
  });
  hasRendered = true;
  document.getElementById("canvas-wrap")!.setAttribute("aria-label", `图 ${String(currentIndex + 1).padStart(2, "0")}：${cur.title.replace(/^图 \d+｜/, "")}`);
  // 一次翻页只播报一句拼好的话（原来计数器 / 幕标签 / 正文三处各播一段）
  srLiveEl.textContent = `${cur.actTitle} · 图 ${String(currentIndex + 1).padStart(2, "0")} / ${SLIDES.length}：${cur.title.replace(/^图 \d+｜/, "")} —— ${cur.subtitle}`;
  // 窄屏正文面板已经把当前这幅念了一遍，摘要里的同一幅就别再念第二遍
  document.getElementById("fig-skeleton")?.remove();
  const panelVisible = getComputedStyle(slideTextEl).display !== "none";
  summaryBoxes.forEach((box, i) => box.toggleAttribute("aria-hidden", panelVisible && i === currentIndex));
  syncSlideText();
}

// 窄屏海报只有 0.35 倍，字读不了：同一幅的标题/副标题/洞见用 DOM 文本重给一遍
let textIndex = -1;
function syncSlideText() {
  if (textIndex === currentIndex) return;
  textIndex = currentIndex;
  const s = SLIDES[currentIndex];
  slideTextEl.style.setProperty("--accent", s.accent);
  document.getElementById("st-chapter")!.textContent = s.chapter;
  document.getElementById("st-title")!.textContent = s.title;
  document.getElementById("st-sub")!.textContent = s.subtitle;
  document.getElementById("st-take")!.textContent = s.takeaway;
}

function layoutAndCenter() {
  const wrap = document.getElementById("canvas-wrap")!;
  // 顶栏在窄屏会变高，先把真实高度交给 CSS，画布才不会被盖住
  document.documentElement.style.setProperty(
    "--bar-h",
    `${document.querySelector(".top-bar")!.getBoundingClientRect().height}px`
  );
  const vw = wrap.clientWidth || window.innerWidth;
  const vh = wrap.clientHeight || window.innerHeight - 166;

  if (viewMode === "single") {
    actLabels.forEach((l) => (l.visible = false));
    slideGroups.forEach((g, idx) => {
      g.x = idx * (SLIDE_W + SLIDE_GAP);
      g.y = 0;
      // 只画当前这一幅：±1 在宽屏上会露出边（1920×800 露出 291px），一幅不留就没有
      g.visible = idx === currentIndex;
    });
    const narrow = vw < 720;
    const scale = Math.min((vw - (narrow ? 24 : 64)) / SLIDE_W, (vh - (narrow ? 16 : 40)) / SLIDE_H, 1.15);
    world.scaleX = scale;
    world.scaleY = scale;
    const targetX = currentIndex * (SLIDE_W + SLIDE_GAP);
    world.x = (vw - SLIDE_W * scale) / 2 - targetX * scale;
    world.y = (vh - SLIDE_H * scale) / 2;
  } else {
    actLabels.forEach((l) => (l.visible = false));
    const gapX = 48;
    const gapY = 40;
    // 手机竖屏硬塞 5 列会把卡片压到 34px 高，点不准：窄屏每行只放 3 幅，卡片回到 57px
    const perRow = vw < 720 ? 3 : 5;
    const totalW = perRow * SLIDE_W + (perRow - 1) * gapX;
    // 幕标题画在屏幕坐标系里（恒定字号），行头预留固定屏幕像素，确保任何缩放下都不压卡片顶边
    const labelFont = vw < 720 ? 12 : 13;
    const headerPx = vw < 720 ? 20 : 24;
    const actGapPx = vw < 720 ? 10 : 14;
    const actsData = ACTS.map((a) => SLIDES.map((s, i) => ({ s, i })).filter((x) => x.s.actIndex === a));
    const actRows = actsData.map((list) => Math.ceil(list.length / perRow));
    const totalCardRows = actRows.reduce((a, b) => a + b, 0);
    const intraGaps = actRows.reduce((a, r) => a + Math.max(0, r - 1), 0);
    const cardsWorldH = totalCardRows * SLIDE_H + intraGaps * gapY;
    const chromePx = ACTS.length * headerPx + (ACTS.length - 1) * actGapPx;
    const fitW = (vw - 48) / totalW;
    const fitH = (vh - 32 - chromePx) / cardsWorldH;
    // 整墙缩进去每幅不足 44px 就点不准（横屏手机 37px）：改成一次一幕、按幕翻页
    wallPaged = SLIDE_H * Math.min(fitW, fitH, 1) < 44;
    const curAct = ACTS.indexOf(SLIDES[currentIndex].actIndex);
    const curCardsH = actRows[curAct] * SLIDE_H + Math.max(0, actRows[curAct] - 1) * gapY;
    const scale = wallPaged
      ? Math.min(fitW, (vh - 32 - headerPx) / curCardsH, 1)
      : Math.min(fitW, fitH, 1);
    const headerWorld = headerPx / scale;
    const actGapWorld = actGapPx / scale;
    const actStartY: number[] = [];
    let curY = 0;
    ACTS.forEach((a, k) => {
      actStartY[k] = curY;
      // 分页模式下只留当前这一幕：相邻幕不露半截，也点不到
      const show = !wallPaged || a === SLIDES[currentIndex].actIndex;
      actsData[k].forEach((x, col) => {
        const g = slideGroups[x.i];
        g.visible = show;
        g.x = (col % perRow) * (SLIDE_W + gapX);
        g.y = curY + headerWorld + Math.floor(col / perRow) * (SLIDE_H + gapY);
      });
      const label = actLabels[k];
      label.text = actTitleOf(a);
      label.fontSize = labelFont;
      label.width = totalW * scale;
      label.visible = show;
      curY += headerWorld + actRows[k] * SLIDE_H + Math.max(0, actRows[k] - 1) * gapY + (k < ACTS.length - 1 ? actGapWorld : 0);
    });
    const totalH = curY;
    world.scaleX = scale;
    world.scaleY = scale;
    world.x = (vw - totalW * scale) / 2;
    const curBlockH = headerWorld + curCardsH;
    world.y = wallPaged
      ? (vh - curBlockH * scale) / 2 - actStartY[curAct] * scale
      : (vh - totalH * scale) / 2;
    actLabels.forEach((label, k) => {
      label.x = world.x ?? 0;
      label.y = (world.y ?? 0) + actStartY[k] * scale;
    });
  }
  updateUIState();
}

// 位置即链接：图号写进 #hash，#7 就是图 07，分享与刷新都落在同一幅
function slideFromHash(fallback = 0): number {
  const n = Number(location.hash.replace(/^#/, ""));
  return Number.isInteger(n) && n >= 1 && n <= SLIDES.length ? n - 1 : fallback;
}

function goToSlide(idx: number) {
  // 到两端就停住，不绕回开头：这是按幕读的叙述，翻到头还跳回第一幅像是按错了
  currentIndex = Math.max(0, Math.min(SLIDES.length - 1, idx));
  history.replaceState(null, "", `#${currentIndex + 1}`);
  layoutAndCenter();
}

function setViewMode(mode: "single" | "grid") {
  viewMode = mode;
  document.body.dataset.mode = mode;
  const singleBtn = document.getElementById("btn-mode-single");
  const gridBtn = document.getElementById("btn-mode-grid");
  singleBtn?.classList.toggle("active", mode === "single");
  gridBtn?.classList.toggle("active", mode === "grid");
  singleBtn?.setAttribute("aria-pressed", String(mode === "single"));
  gridBtn?.setAttribute("aria-pressed", String(mode === "grid"));
  layoutAndCenter();
}

// 墙装不下时（矮视口）一屏只给一幕：← → 和两侧按钮改成翻幕
function stepAct(dir: number) {
  const k = ACTS.indexOf(SLIDES[currentIndex].actIndex) + dir;
  const target = ACTS[Math.max(0, Math.min(ACTS.length - 1, k))];
  if (target === undefined) return;
  goToSlide(SLIDES.findIndex((s) => s.actIndex === target));
}

document.getElementById("btn-prev")?.addEventListener("click", () => {
  if (viewMode === "grid" && wallPaged) return stepAct(-1);
  if (viewMode === "grid") setViewMode("single");
  goToSlide(currentIndex - 1);
});

document.getElementById("btn-next")?.addEventListener("click", () => {
  if (viewMode === "grid" && wallPaged) return stepAct(1);
  if (viewMode === "grid") setViewMode("single");
  goToSlide(currentIndex + 1);
});

document.getElementById("btn-mode-single")?.addEventListener("click", () => setViewMode("single"));
document.getElementById("btn-mode-grid")?.addEventListener("click", () => setViewMode("grid"));

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    if (viewMode === "grid" && wallPaged) return stepAct(-1);
    if (viewMode === "grid") setViewMode("single");
    goToSlide(currentIndex - 1);
  } else if (e.key === "ArrowRight") {
    if (viewMode === "grid" && wallPaged) return stepAct(1);
    if (viewMode === "grid") setViewMode("single");
    goToSlide(currentIndex + 1);
  } else if (e.key === "Home") {
    goToSlide(0);
  } else if (e.key === "End") {
    goToSlide(SLIDES.length - 1);
  } else if (e.key === "f" || e.key === "F") {
    if (document.fullscreenElement) void document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  } else if (e.key === "g" || e.key === "G") {
    setViewMode(viewMode === "grid" ? "single" : "grid");
  } else if (/^[1-5]$/.test(e.key)) {
    const idx = SLIDES.findIndex((s) => s.actIndex === Number(e.key));
    if (idx >= 0) {
      setViewMode("single");
      goToSlide(idx);
    }
  }
});

// 拖窗口时 resize 会连发，一帧最多重排一次（每次 0.23ms，幅数上去也不至于卡）
let resizeQueued = false;
window.addEventListener("resize", () => {
  if (resizeQueued) return;
  resizeQueued = true;
  requestAnimationFrame(() => {
    resizeQueued = false;
    layoutAndCenter();
  });
});
// 只认 #1..#16：别的锚点（例如跳过链接的 #canvas-wrap）不该把读者弹回第一幅
document.querySelector(".skip-link")?.addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("canvas-wrap")?.focus();
});
window.addEventListener("hashchange", () => goToSlide(slideFromHash(currentIndex)));
goToSlide(slideFromHash());
