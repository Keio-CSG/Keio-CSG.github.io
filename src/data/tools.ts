/**
 * Tools and teaching material the lab builds and runs alongside its papers.
 * Listed at the foot of the projects page; the textbook is also linked from
 * the recruit FAQ, since it is how an incoming student can get a head start.
 */
export interface LabTool {
  name: { ja: string; en: string };
  kind: { ja: string; en: string };
  desc: { ja: string; en: string };
  href: string;
  icon: string;
}

export const zundamonAnalog: LabTool = {
  name: { ja: "ずんだもんと学ぶアナログ回路", en: "Analog Circuits with Zundamon" },
  kind: { ja: "教材", en: "Teaching" },
  desc: {
    ja: "回路理論は学んだけれどトランジスタ回路は初めて、という学部生向けのWeb教科書。四国めたんとずんだもんの対話で、MOSFETの基礎から増幅回路、周波数特性まで順に学べます。",
    en: "A web textbook (in Japanese) for undergraduates who know circuit theory but are new to transistors. A dialogue between Shikoku Metan and Zundamon walks from MOSFET basics through amplifiers to frequency response.",
  },
  href: "https://keio-csg.github.io/zundamon-analog/",
  icon: "book",
};

export const yaruoCpuCircuit: LabTool = {
  name: { ja: "やる夫で学ぶ CPU 回路設計", en: "CPU Circuit Design with Yaruo" },
  kind: { ja: "教材", en: "Teaching" },
  desc: {
    ja: "STAやFO4の基礎から、RISC-V 5段パイプライン、キャッシュ、Out-of-Order実行、分岐予測、シストリックアレイ、物理サインオフまでを対話形式で学ぶWeb教科書。合成可能なSystemVerilogと体験デモ付き。",
    en: "A dialogue-style web textbook (in Japanese) on hardware-centric CPU design, from STA and FO4 budgets through a 5-stage RISC-V pipeline, caches, out-of-order execution, branch prediction, systolic arrays, and physical signoff, with synthesizable SystemVerilog and interactive demos.",
  },
  href: "https://kentaroy47.github.io/yaruo-cpu-circuit/",
  icon: "book",
};

export const yaruoHighSpeedIo: LabTool = {
  name: { ja: "やる夫で学ぶ高速メモリ I/O", en: "High-Speed Memory I/O with Yaruo" },
  kind: { ja: "教材", en: "Teaching" },
  desc: {
    ja: "DDR1からDDR5・LPDDR5X・GDDR7・HBM4まで、高速メモリPHYの回路と信号品質（SI）を対話形式で通観するWeb教科書。終端・アイパターン・等化器（FFE/CTLE/DFE）・位相補間器を動くデモ付きで解説。",
    en: "A dialogue-style web textbook (in Japanese) tracing high-speed memory I/O from DDR1 to DDR5, LPDDR5X, GDDR7, and HBM4 — covering termination, eye diagrams, equalization (FFE/CTLE/DFE), phase interpolators, and training with interactive demos.",
  },
  href: "https://kentaroy47.github.io/yaruo-highspeedio/",
  icon: "book",
};

export const yaruoThermodynamic: LabTool = {
  name: { ja: "やる夫で学ぶ Thermodynamic Computing", en: "Thermodynamic Computing with Yaruo" },
  kind: { ja: "教材", en: "Teaching" },
  desc: {
    ja: "回路の厄介者であるkT/C熱雑音を、逆行列計算や確率AIの計算エンジンへ変える熱力学コンピューティングのWeb教科書。熱雑音の基礎からSPU回路、p-bit、シリコン実装の課題まで対話形式で学べます。",
    en: "A dialogue-style web textbook (in Japanese) on thermodynamic computing — turning kT/C thermal noise from a nuisance into a compute engine for matrix inversion and probabilistic AI, covering thermal noise basics, SPU circuits, p-bits, and silicon implementation.",
  },
  href: "https://kentaroy47.github.io/thermodynamic-computing/",
  icon: "book",
};

export const topsscs: LabTool = {
  name: { ja: "TopSSCS", en: "TopSSCS" },
  kind: { ja: "研究", en: "Research" },
  desc: {
    ja: "ISSCC・VLSI・JSSC・CICC・A-SSCC・ESSERC での論文発表をもとに、国内の大学・企業をランキング。日本の集積回路研究の現在地を可視化します。",
    en: "Ranks Japanese universities and companies by their papers at ISSCC, VLSI, JSSC, CICC, A-SSCC and ESSERC — a picture of where integrated-circuit research in Japan stands.",
  },
  href: "https://kentaroy47.github.io/topsscs/orgs/index.html",
  icon: "chip",
};

export const labTools: LabTool[] = [
  zundamonAnalog,
  yaruoCpuCircuit,
  yaruoHighSpeedIo,
  yaruoThermodynamic,
  topsscs,
];
