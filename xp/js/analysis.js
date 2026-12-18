/* ===================================================================
   从夯到拉 —— 属性画像
   输入排序引擎得到的 θ 与后验协方差，输出：
     1) 每个属性组的边际效应（比全体平均高多少 / 低多少）
     2) 岭回归：属性标签能解释多少偏好（R²），以及每个条目的预测残差
     3) 称号、例外（「说不上来但就是喜欢」的私货）
   这些全部是描述性的，不是因果推断。
   =================================================================== */
(function (root) {
  "use strict";
  const LA = root.LA;

  const mean = (a) => { let s = 0; for (const v of a) s += v; return a.length ? s / a.length : 0; };
  const variance = (a) => {
    const m = mean(a);
    let s = 0;
    for (const v of a) s += (v - m) * (v - m);
    return a.length ? s / a.length : 0;
  };
  const sigmoid = (x) => 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, x))));
  const r3 = (x) => Math.round(x * 1000) / 1000;

  function strengthWord(b) {
    const a = Math.abs(b);
    if (a >= 1.0) return "非常明显";
    if (a >= 0.55) return "明显";
    if (a >= 0.25) return "有一点";
    return "几乎没有";
  }

  /* 维度解读分三档：跨度越大，口味越鲜明。全部只看数据跨度，不再做显著性判决。 */
  function tierOf(span) {
    if (span >= 0.5) return "clear";
    if (span >= 0.2) return "mild";
    return "flat";
  }
  function fmtEff(x) { return (x >= 0 ? "+" : "") + x.toFixed(2); }

  /* 12 星座 → 四象：仅用于「局长偏好画像」展示。
     筛选维度与数据层仍保留 12 星座，不受影响。 */
  const ELEMENT_OF = {
    "白羊座": "火象", "狮子座": "火象", "射手座": "火象",
    "金牛座": "土象", "处女座": "土象", "摩羯座": "土象",
    "双子座": "风象", "天秤座": "风象", "水瓶座": "风象",
    "巨蟹座": "水象", "天蝎座": "水象", "双鱼座": "水象",
  };
  const ELEMENT_ORDER = ["火象", "土象", "风象", "水象"];

  /* 按维度数据生成解读文案：先说谁最来电、谁被冷落，再说跨度大小。 */
  function dimNarrative(attr, rows, span) {
    const t = tierOf(span);
    const top = rows[0], bot = rows[rows.length - 1];
    const multi = rows.length > 2;
    const f = fmtEff;
    if (t === "clear") {
      if (multi) {
        const second = rows[1];
        const low = rows[rows.length - 2] !== bot ? rows[rows.length - 2] : bot;
        let s = `局长对 **${top.v}** 最来电（${f(top.eff)}）`;
        if (second && second.eff > 0.05) s += `，**${second.v}** 紧跟着（${f(second.eff)}）`;
        s += `；**${low.v}**${low.v !== bot.v ? ` 与 **${bot.v}**` : ""} 被晾在一边（${f(bot.eff)}）`;
        return s + `。首尾差了 ${span.toFixed(2)}，偏心得很明显。`;
      }
      return `**${top.v}** ${f(top.eff)} 明显压过 **${bot.v}** ${f(bot.eff)}，落差 ${span.toFixed(2)}。这一栏局长心里有杆秤，倾向很清楚。`;
    }
    if (t === "mild") {
      if (multi) {
        return `**${top.v}** ${f(top.eff)} 稍稍领先，**${bot.v}** ${f(bot.eff)} 靠后，跨度 ${span.toFixed(2)}。方向是有的，只是还没到死心塌地的程度。`;
      }
      return `**${top.v}** ${f(top.eff)} 略胜 **${bot.v}** ${f(bot.eff)}，跨度 ${span.toFixed(2)}。局长更吃前者这一口，但换后者也不是不行。`;
    }
    return `**${top.v}** ${f(top.eff)} 与 **${bot.v}** ${f(bot.eff)} 几乎打平，只差 ${span.toFixed(2)}。这一栏局长是真的不挑，基本是平着走的。`;
  }

  /* 海拉批注：按维度给一句俏皮脚注；最不设限的维度统一用一句。 */
  const QUIPS = {
    rarity: "嘴上说看重实力，手却很诚实地点向了那一档。",
    career: "职业这一栏，局长的偏好藏都藏不住。",
    faction: "阵营站队这件事，局长比谁都坦白。",
    gender: "档案不评价性别取向，只记录局长一次次伸出的手。",
    height: "身高这把尺，局长量得比谁都准。",
    zodiac: "星座是玄学，但局长的偏心是真真切切的。",
    body: "体型这条线，局长自有其一把尺。",
    temperament: "嘴上雨露均沾，档案里记得清清楚楚。",
    mbtiEI: "「我都行」这三个字，局长说得最不真诚的一次。",
    mbtiSN: "脚踏实地还是天马行空，局长心里有数。",
    mbtiTF: "心动排在正确前面，记下了。",
    mbtiJP: "这一栏翻不出花样，档案就不硬凑结论了。"
  };
  function quipFor(attr, tier) {
    if (tier === "flat") return "真正的雨露均沾，长这样。档案不硬凑结论。";
    return QUIPS[attr.key] || (tier === "mild" ? "方向隐隐约约，档案先记一笔。" : "这条线，局长的偏心藏不住。");
  }

  function valueOf(item, key) {
    const v = item && item.attrs ? item.attrs[key] : undefined;
    return v === null || v === undefined ? "" : String(v);
  }

  /* 列出某个属性在当前数据集里实际出现的取值，并保持 meta.values 里的顺序 */
  function presentValues(items, attr) {
    const have = new Set(items.map((it) => valueOf(it, attr.key)).filter(Boolean));
    const ordered = [];
    for (const v of attr.values || []) {
      if (have.has(v)) { ordered.push(v); have.delete(v); }
    }
    for (const v of [...have].sort()) ordered.push(v);
    return ordered;
  }

  function design(items, attrs) {
    const cols = [];
    for (const attr of attrs) {
      const vals = presentValues(items, attr);
      if (vals.length < 2) continue;
      for (const v of vals.slice(1)) {
        cols.push(items.map((it) => (valueOf(it, attr.key) === v ? 1 : 0)));
      }
    }
    const n = items.length;
    const d = cols.length;
    const X = new Array(n);
    for (let i = 0; i < n; i++) {
      const row = new Float64Array(d);
      for (let j = 0; j < d; j++) row[j] = cols[j][i];
      X[i] = row;
    }
    return { X, d };
  }

  function fitRidge(X, y, varDiag) {
    const n = X.length;
    const d = X[0] ? X[0].length : 0;
    if (!d) return null;
    const A = new Array(d);
    for (let i = 0; i < d; i++) A[i] = new Float64Array(d);
    const b = new Float64Array(d);

    for (let r = 0; r < n; r++) {
      const wr = 1 / Math.max(varDiag[r] || 1, 1e-6);
      const Xr = X[r];
      for (let i = 0; i < d; i++) {
        const xi = Xr[i];
        if (!xi) continue;
        b[i] += xi * wr * y[r];
        for (let j = 0; j < d; j++) A[i][j] += xi * wr * Xr[j];
      }
    }

    let tr = 0;
    for (let i = 0; i < d; i++) tr += A[i][i];
    const lam = Math.max(tr / d, 1e-6);
    for (let i = 0; i < d; i++) A[i][i] += lam;

    let inv;
    try { inv = LA.invSym(A); } catch (_) { return null; }
    const beta = new Float64Array(d);
    for (let i = 0; i < d; i++) {
      let s = 0;
      for (let j = 0; j < d; j++) s += inv[i][j] * b[j];
      beta[i] = s;
    }
    return beta;
  }

  function build(items, theta, Sigma, tier, attrs) {
    const n = items.length;
    // 群体维度（气质群组等筛选维度）+ MBTI 四字母轴（仅画像解读，不进筛选）
    // 四字母轴来自 DATASET.mbtiAxisAttrs，由 mbti.js 注入。
    const baseAttrs = (attrs || []).slice();
    const axisAttrs = (root.DATASET && root.DATASET.mbtiAxisAttrs) || [];
    const hasAxis = baseAttrs.some((a) => a.key === "mbtiEI");
    const analysisAttrs = hasAxis ? baseAttrs : baseAttrs.concat(axisAttrs);
    const out = { ok: true, n, insufficient: false, attrs: analysisAttrs };

    const order = [];
    for (let i = 0; i < n; i++) order.push(i);
    order.sort((a, b) => theta[b] - theta[a] || a - b);
    const rank = new Int16Array(n);
    order.forEach((i, r) => { rank[i] = r + 1; });

    const head = order.slice(0, 5).map((i) => ({
      i, id: items[i].id, name: items[i].name, emoji: items[i].emoji,
      rank: rank[i], tier: tier ? tier[i] : null,
    }));
    out.head = head;

    if (n < 12) {
      out.insufficient = true;
      out.r2 = 0;
      out.dims = [];
      out.dim_rank = [];
      out.identity = null;
      out.loved = [];
      out.hated = [];
      out.summary = "局长圈定的人太少，属性画像暂时不展开（至少需要 12 位禁闭者）。放宽筛选即可查看——排行和五档照常有效，本档案不会因为人少就罢工。";
      return out;
    }

    const varDiag = Sigma.map((row, i) => Math.max(row[i], 1e-9));
    const varT = variance(theta);
    const { X, d } = design(items, analysisAttrs);
    const beta = fitRidge(X, theta, varDiag);

    let pred, resid, r2;
    if (beta) {
      pred = X.map((row) => {
        let s = 0;
        for (let j = 0; j < row.length; j++) s += row[j] * beta[j];
        return s;
      });
      resid = theta.map((t, i) => t - pred[i]);
      r2 = 1 - variance(resid) / Math.max(varT, 1e-9);
      r2 = Math.max(0, Math.min(1, r2));
    } else {
      pred = new Array(n).fill(0);
      resid = theta.map((t) => t - mean(theta));
      r2 = 0;
    }
    out.r2 = r3(r2);

    /* ---------------- 边际效应 ---------------- */
    const dims = [];
    /* 按给定取值列表聚合边际效应；zodiacByElement 时为「四象」分组。 */
    function groupRows(attr, vals, byElement) {
      const rows = [];
      for (const v of vals) {
        const idx = [];
        items.forEach((it, i) => {
          const raw = valueOf(it, attr.key);
          if (byElement ? ELEMENT_OF[raw] === v : raw === v) idx.push(i);
        });
        const m = idx.length;
        if (m < 2) continue;
        const eff = mean(idx.map((i) => theta[i]));
        let vsum = 0;
        for (const i of idx) vsum += varDiag[i];
        const se = Math.sqrt(vsum / (m * m) + varT / Math.max(m, 1));
        const z = se > 0 ? eff / se : 0;
        rows.push({
          v, eff: r3(eff), se: r3(se), z: Math.round(z * 100) / 100,
          n: m, p_win: r3(sigmoid(eff)), sig: Math.abs(z) >= 2.0,
        });
      }
      rows.sort((a, b) => b.eff - a.eff || b.n - a.n);
      return rows;
    }

    for (const attr of analysisAttrs) {
      const vals = presentValues(items, attr);
      if (vals.length < 2) continue;
      const rows = groupRows(attr, vals, false);
      if (rows.length < 2) continue;
      const span = rows[0].eff - rows[rows.length - 1].eff;
      const tier = tierOf(span);
      const dim = {
        key: attr.key, label: attr.label, rows,
        span: r3(span),
        tier,
        quip: quipFor(attr, tier),
        text: dimNarrative(attr, rows, span),
      };
      /* 星座：仅为「局长偏好画像」额外生成四象展示数据。
         身份卡称号、维度重要性排名、筛选维度仍使用上面 12 星座的原值。 */
      if (attr.key === "zodiac") {
        const eVals = ELEMENT_ORDER.filter((e) => items.some((it) => ELEMENT_OF[valueOf(it, "zodiac")] === e));
        const erows = groupRows(attr, eVals, true);
        if (erows.length >= 2) {
          const espan = erows[0].eff - erows[erows.length - 1].eff;
          const etier = tierOf(espan);
          dim.display = {
            label: "星座四象", rows: erows,
            span: r3(espan), tier: etier,
            quip: "十二座归成四象，局长的偏心也跟着换了套说法。",
            text: dimNarrative(attr, erows, r3(espan)),
          };
        }
      }
      dims.push(dim);
    }

    const dimsSorted = dims.slice().sort((a, b) => b.span - a.span);
    out.dims = dims;
    out.dim_rank = dimsSorted.map((d) => ({ label: d.label, span: d.span }));
    /* 有明确方向的维度：跨度达到「倾向清晰」档。
       和新版每维文案保持同一口径——只看跨度，不再看显著性。 */
    const signalDims = dimsSorted.filter((d) => d.tier === "clear" && d.rows[0].eff > 0);

    /* ---------------- 称号 ---------------- */
    const cands = [];
    for (const d of dimsSorted) {
      const top = d.rows[0];
      if (d.tier === "clear" && top.eff > 0.25) cands.push([d, top]);
    }
    let title, dom, domVal;
    const strong = cands.length > 0;
    if (strong) {
      const parts = cands.slice(0, 2).map(([, t]) => t.v);
      title = parts.join("·") + "爱好者";
      dom = cands[0][0];
      domVal = cands[0][1];
    } else {
      title = "雨露均沾型选手";
      dom = dimsSorted[0] || null;
      domVal = dom ? dom.rows[0] : null;
    }

    let driver, dcode;
    if (r2 >= 0.5) { driver = "标签依赖型"; dcode = "T"; }
    else if (r2 >= 0.35) { driver = "标签玄学混合型"; dcode = "H"; }
    else { driver = "纯凭感觉型"; dcode = "S"; }

    const attrMeta = analysisAttrs.find((a) => dom && a.key === dom.key);
    const dimCode = attrMeta && attrMeta.code ? attrMeta.code : (dom ? "X" : "X");
    const code = `${dcode}-${dimCode}`;
    const sub = dom
      ? `${driver} · ${strong ? `最挑「${dom.label}」 · ` : ""}标签解释度 ${Math.round(r2 * 100)}%`
      : `${driver} · 标签解释度 ${Math.round(r2 * 100)}%`;

    const lines = [];
    if (strong && domVal) {
      lines.push(`据观察，「${domVal.v}」是局长的第一加分项——其他条件相同时，局长有 ` +
        `${Math.round(domVal.p_win * 100)}% 的概率选它。局长对此坚决否认。`);
    } else if (signalDims.length) {
      lines.push("据观察，局长的口味体现在「不太吃」某些属性上，正向的偏爱还藏得比较深。局长嘴上说「雨露均沾」，档案表示存疑。");
    } else {
      lines.push("这一局里各属性差别都不大，局长暂时没露出鲜明偏好——不一定是没口味，也可能只是排得还不够多。局长通常会在此时表示「我都喜欢」。");
    }
    const weak = dimsSorted.length ? dimsSorted[dimsSorted.length - 1] : null;
    if (weak && weak !== dom) {
      if (weak.tier === "flat") {
        lines.push(`在局长最不设限的「${weak.label}」上，各组几乎打平（跨度 ${weak.span.toFixed(2)}）——这一栏是真的不挑。`);
      } else {
        lines.push(`连局长最不设限的「${weak.label}」上，都拉出了 ${weak.span.toFixed(2)} 的差距——嘴上不挑，档案可都记着。`);
      }
    }
    lines.push(`属性标签能解释局长 ${Math.round(r2 * 100)}% 的偏好，剩下的 ` +
      `${100 - Math.round(r2 * 100)}% 是别人模仿不来的私货——局长把它称作「眼光」。`);

    out.identity = { title, code, sub, lines, driver };

    /* ---------------- 私货（残差大的例外） ---------------- */
    const predOrder = [];
    for (let i = 0; i < n; i++) predOrder.push(i);
    predOrder.sort((a, b) => pred[b] - pred[a] || a - b);
    const predRank = new Int16Array(n);
    predOrder.forEach((i, r) => { predRank[i] = r + 1; });

    const sdR = Math.sqrt(variance(resid)) || 1.0;
    const byResid = [];
    for (let i = 0; i < n; i++) byResid.push(i);
    byResid.sort((a, b) => resid[b] - resid[a] || a - b);
    const loved = [], hated = [];
    for (const i of byResid) {
      const zr = resid[i] / sdR;
      const t = tier ? tier[i] : 3;
      if (zr > 0.8 && t <= 2 && loved.length < 4) {
        loved.push({
          i, id: items[i].id, name: items[i].name, emoji: items[i].emoji,
          rank: rank[i], resid: Math.round(zr * 100) / 100,
          why: `按画像本该第 ${predRank[i]} 名`,
        });
      }
      if (zr < -0.8 && t >= 4 && hated.length < 4) {
        hated.push({
          i, id: items[i].id, name: items[i].name, emoji: items[i].emoji,
          rank: rank[i], resid: Math.round(zr * 100) / 100,
          why: `按画像本该第 ${predRank[i]} 名`,
        });
      }
    }
    out.loved = loved;
    out.hated = hated;

    /* ---------------- 一句话总结 ---------------- */
    let s = "";
    if (signalDims.length) {
      s = `据观察，局长在「${signalDims[0].label}」上最有讲究`;
      const weakest = dimsSorted[dimsSorted.length - 1];
      if (weakest && weakest !== signalDims[0]) s += `，在「${weakest.label}」上相对最不设限`;
      s += "。";
    } else if (dimsSorted.length) {
      s = "这一局还没看出局长特别挑哪一类——再多排几轮，画像会更清楚。局长此时通常表示「随便」。";
    }
    if (loved.length) {
      s += `最典型的例外是「${loved[0].name}」——它并不符合局长的标签画像，但局长坚持把它排得很高。`;
    } else if (!s) {
      s = "档案数据还不够，再排几题会更清楚。";
    }
    out.summary = s;

    return out;
  }

  root.Analysis = { build };
  if (typeof module !== "undefined" && module.exports) module.exports = { build };
})(typeof window !== "undefined" ? window : globalThis);
