/* ===================================================================
   MBTI 维度注入：由「无期迷途_165位禁闭者_MBTI单一答案.xlsx」生成
   按序号把 16型/气质群组/置信度 注入 DATASET.items，
   并追加「气质群组」筛选维度。data.js 源文件保持不动。
   =================================================================== */
(function (root) {
  "use strict";
  var DATA = root.DATASET;
  if (!DATA || !DATA.items) return;
  // 序号 -> { mbti, group, conf }
  var MAP = {
    "001": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "002": { mbti: "ENTP", group: "分析师（NT）", conf: "中" },
    "003": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "004": { mbti: "INFJ", group: "外交家（NF）", conf: "中高" },
    "005": { mbti: "ESTJ", group: "守护者（SJ）", conf: "中" },
    "006": { mbti: "ISFP", group: "探险家（SP）", conf: "中" },
    "007": { mbti: "INFP", group: "外交家（NF）", conf: "中" },
    "008": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "009": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "010": { mbti: "INTJ", group: "分析师（NT）", conf: "低" },
    "011": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中" },
    "012": { mbti: "ENTJ", group: "分析师（NT）", conf: "中高" },
    "013": { mbti: "ISFP", group: "探险家（SP）", conf: "中" },
    "014": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "015": { mbti: "ENFP", group: "外交家（NF）", conf: "中" },
    "016": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "017": { mbti: "INTJ", group: "分析师（NT）", conf: "低" },
    "018": { mbti: "ESFP", group: "探险家（SP）", conf: "中" },
    "019": { mbti: "ENTJ", group: "分析师（NT）", conf: "中" },
    "020": { mbti: "INTP", group: "分析师（NT）", conf: "中" },
    "021": { mbti: "ENTJ", group: "分析师（NT）", conf: "中高" },
    "022": { mbti: "INTP", group: "分析师（NT）", conf: "中高" },
    "023": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "024": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "025": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "026": { mbti: "ESTP", group: "探险家（SP）", conf: "中高" },
    "027": { mbti: "ISTP", group: "探险家（SP）", conf: "中高" },
    "028": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "029": { mbti: "INTP", group: "分析师（NT）", conf: "低" },
    "030": { mbti: "ISFP", group: "探险家（SP）", conf: "中" },
    "031": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "032": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "033": { mbti: "ISFP", group: "探险家（SP）", conf: "中高" },
    "034": { mbti: "ENTP", group: "分析师（NT）", conf: "中高" },
    "035": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中" },
    "036": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中" },
    "037": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中高" },
    "038": { mbti: "INFP", group: "外交家（NF）", conf: "低" },
    "039": { mbti: "ENTP", group: "分析师（NT）", conf: "中高" },
    "040": { mbti: "ESTP", group: "探险家（SP）", conf: "中高" },
    "041": { mbti: "ENTP", group: "分析师（NT）", conf: "中" },
    "042": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中" },
    "043": { mbti: "INFP", group: "外交家（NF）", conf: "中高" },
    "044": { mbti: "ISFJ", group: "守护者（SJ）", conf: "低" },
    "045": { mbti: "ESFP", group: "探险家（SP）", conf: "中" },
    "046": { mbti: "ENFP", group: "外交家（NF）", conf: "中高" },
    "047": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "048": { mbti: "ISFP", group: "探险家（SP）", conf: "低" },
    "049": { mbti: "INFP", group: "外交家（NF）", conf: "中高" },
    "050": { mbti: "ISTJ", group: "守护者（SJ）", conf: "低" },
    "051": { mbti: "ENTJ", group: "分析师（NT）", conf: "中" },
    "052": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "053": { mbti: "INFP", group: "外交家（NF）", conf: "中高" },
    "054": { mbti: "INFJ", group: "外交家（NF）", conf: "中高" },
    "055": { mbti: "ISFP", group: "探险家（SP）", conf: "低" },
    "056": { mbti: "ENFJ", group: "外交家（NF）", conf: "中" },
    "057": { mbti: "ISFP", group: "探险家（SP）", conf: "中高" },
    "058": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "059": { mbti: "ESFP", group: "探险家（SP）", conf: "中" },
    "060": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "061": { mbti: "INTJ", group: "分析师（NT）", conf: "低" },
    "062": { mbti: "ENFP", group: "外交家（NF）", conf: "中高" },
    "063": { mbti: "ENTP", group: "分析师（NT）", conf: "中高" },
    "064": { mbti: "INTP", group: "分析师（NT）", conf: "中" },
    "065": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "066": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "067": { mbti: "INFJ", group: "外交家（NF）", conf: "中高" },
    "068": { mbti: "ESFP", group: "探险家（SP）", conf: "中" },
    "069": { mbti: "INFP", group: "外交家（NF）", conf: "中高" },
    "070": { mbti: "ESTP", group: "探险家（SP）", conf: "中高" },
    "071": { mbti: "INTP", group: "分析师（NT）", conf: "中高" },
    "072": { mbti: "ISFP", group: "探险家（SP）", conf: "低" },
    "073": { mbti: "ENTJ", group: "分析师（NT）", conf: "中高" },
    "074": { mbti: "ESTP", group: "探险家（SP）", conf: "中高" },
    "075": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "076": { mbti: "ENTJ", group: "分析师（NT）", conf: "中高" },
    "077": { mbti: "ISTP", group: "探险家（SP）", conf: "中" },
    "078": { mbti: "ISFP", group: "探险家（SP）", conf: "中" },
    "079": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中高" },
    "080": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中" },
    "081": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "082": { mbti: "INTP", group: "分析师（NT）", conf: "中高" },
    "083": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "084": { mbti: "INTP", group: "分析师（NT）", conf: "中高" },
    "085": { mbti: "ESTP", group: "探险家（SP）", conf: "中" },
    "086": { mbti: "ESTP", group: "探险家（SP）", conf: "中" },
    "087": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "088": { mbti: "ISFP", group: "探险家（SP）", conf: "中高" },
    "089": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "090": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "091": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "092": { mbti: "INFP", group: "外交家（NF）", conf: "中高" },
    "093": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "094": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "095": { mbti: "ISTP", group: "探险家（SP）", conf: "中高" },
    "096": { mbti: "ESFP", group: "探险家（SP）", conf: "中" },
    "097": { mbti: "INFP", group: "外交家（NF）", conf: "中高" },
    "098": { mbti: "ISTP", group: "探险家（SP）", conf: "中" },
    "099": { mbti: "ESFP", group: "探险家（SP）", conf: "中" },
    "100": { mbti: "INTP", group: "分析师（NT）", conf: "中高" },
    "101": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "102": { mbti: "INFP", group: "外交家（NF）", conf: "中高" },
    "103": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "104": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "105": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中" },
    "106": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "107": { mbti: "ISFP", group: "探险家（SP）", conf: "低" },
    "108": { mbti: "ISTJ", group: "守护者（SJ）", conf: "低" },
    "109": { mbti: "INFJ", group: "外交家（NF）", conf: "中" },
    "110": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "111": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "112": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中高" },
    "113": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "114": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "115": { mbti: "INTP", group: "分析师（NT）", conf: "中高" },
    "116": { mbti: "ENTP", group: "分析师（NT）", conf: "中高" },
    "117": { mbti: "INFJ", group: "外交家（NF）", conf: "中" },
    "118": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "119": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中高" },
    "120": { mbti: "ISFP", group: "探险家（SP）", conf: "中" },
    "121": { mbti: "ISFP", group: "探险家（SP）", conf: "中高" },
    "122": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中" },
    "123": { mbti: "ESTP", group: "探险家（SP）", conf: "中高" },
    "124": { mbti: "ENTP", group: "分析师（NT）", conf: "中高" },
    "125": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中高" },
    "126": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "127": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "128": { mbti: "INTP", group: "分析师（NT）", conf: "中" },
    "129": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "130": { mbti: "ISFP", group: "探险家（SP）", conf: "中" },
    "131": { mbti: "ISFP", group: "探险家（SP）", conf: "中" },
    "132": { mbti: "ISTJ", group: "守护者（SJ）", conf: "低" },
    "133": { mbti: "INFJ", group: "外交家（NF）", conf: "中高" },
    "134": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "135": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "136": { mbti: "ESFP", group: "探险家（SP）", conf: "高" },
    "137": { mbti: "ISTP", group: "探险家（SP）", conf: "中高" },
    "138": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "139": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中高" },
    "140": { mbti: "ISTJ", group: "守护者（SJ）", conf: "高" },
    "141": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "142": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "143": { mbti: "ISTP", group: "探险家（SP）", conf: "中高" },
    "144": { mbti: "INTP", group: "分析师（NT）", conf: "中" },
    "145": { mbti: "ISFP", group: "探险家（SP）", conf: "中高" },
    "146": { mbti: "ISTP", group: "探险家（SP）", conf: "中" },
    "147": { mbti: "INTJ", group: "分析师（NT）", conf: "中高" },
    "148": { mbti: "INTJ", group: "分析师（NT）", conf: "高" },
    "149": { mbti: "ESFP", group: "探险家（SP）", conf: "高" },
    "150": { mbti: "ESFJ", group: "守护者（SJ）", conf: "中" },
    "151": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中高" },
    "152": { mbti: "ESTP", group: "探险家（SP）", conf: "中高" },
    "153": { mbti: "ESFP", group: "探险家（SP）", conf: "中" },
    "154": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "155": { mbti: "ESFP", group: "探险家（SP）", conf: "高" },
    "156": { mbti: "ISFJ", group: "守护者（SJ）", conf: "中" },
    "157": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "158": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中" },
    "159": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "160": { mbti: "ISTJ", group: "守护者（SJ）", conf: "中高" },
    "161": { mbti: "ISFP", group: "探险家（SP）", conf: "中高" },
    "162": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "163": { mbti: "INTJ", group: "分析师（NT）", conf: "中" },
    "164": { mbti: "ESFP", group: "探险家（SP）", conf: "中高" },
    "165": { mbti: "ISTP", group: "探险家（SP）", conf: "中" }
  };
  // 四字母轴：把 16 型拆成 4 组二元，供画像解读（不进入筛选标签）
  var AXIS_DEF = [
    { key: "mbtiEI", label: "外向 / 内向", values: ["外向(E)", "内向(I)"] },
    { key: "mbtiSN", label: "实感 / 直觉", values: ["实感(S)", "直觉(N)"] },
    { key: "mbtiTF", label: "思考 / 情感", values: ["思考(T)", "情感(F)"] },
    { key: "mbtiJP", label: "判断 / 感知", values: ["判断(J)", "感知(P)"] }
  ];
  function axisValue(mbti, idx) {
    var c = mbti.charAt(idx);
    var pair = [["E","外向(E)","内向(I)"],["S","实感(S)","直觉(N)"],
      ["T","思考(T)","情感(F)"],["J","判断(J)","感知(P)"]][idx];
    return c === pair[0] ? pair[1] : pair[2];
  }
  // 注入每个 item
  DATA.items.forEach(function (it) {
    var rec = MAP[it.id];
    if (!rec) return;
    it.mbti = rec.mbti;
    it.mbtiGroup = rec.group;
    it.mbtiConf = rec.conf;
    if (!it.attrs) it.attrs = {};
    it.attrs.temperament = rec.group;
    it.attrs.mbtiEI = axisValue(rec.mbti, 0);
    it.attrs.mbtiSN = axisValue(rec.mbti, 1);
    it.attrs.mbtiTF = axisValue(rec.mbti, 2);
    it.attrs.mbtiJP = axisValue(rec.mbti, 3);
  });
  // 气质群组：筛选维度（放进 DATA.attrs，自动出现在筛选标签与画像）
  var groups = ["探险家（SP）", "守护者（SJ）", "分析师（NT）", "外交家（NF）"];
  var hasTemp = (DATA.attrs || []).some(function (a) { return a.key === "temperament"; });
  if (!hasTemp) {
    DATA.attrs = DATA.attrs || [];
    DATA.attrs.push({ key: "temperament", label: "气质群组", code: "格", values: groups });
  }
  // 暴露给 analysis.js：四字母轴只做画像解读，不进筛选
  DATA.mbtiAxisAttrs = AXIS_DEF;
  root.MBTI_MAP = MAP;
})(window);
