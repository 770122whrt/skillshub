#!/usr/bin/env node
/**
 * 奇门遁甲排盘计算脚本
 * 用法: node qimen.js [日期] [时间]
 * 示例: node qimen.js 2026-05-08 14:30
 *       node qimen.js  (不传参数则用当前时间)
 */

const { Lunar, Solar } = require('lunar-javascript');

// ============ 常量定义 ============

const TIAN_GAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const DI_ZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

const SAN_QI_LIU_YI = ['戊', '己', '庚', '辛', '壬', '癸', '丁', '丙', '乙'];

const LUO_SHU_ORDER = ['1', '8', '3', '4', '9', '2', '7', '6'];

const JIU_GONG = {
  '1': { name: '坎', direction: '正北', element: 'shui' },
  '2': { name: '坤', direction: '西南', element: 'tu' },
  '3': { name: '震', direction: '正东', element: 'mu' },
  '4': { name: '巽', direction: '东南', element: 'mu' },
  '5': { name: '中', direction: '中宫', element: 'tu' },
  '6': { name: '乾', direction: '西北', element: 'jin' },
  '7': { name: '兑', direction: '正西', element: 'jin' },
  '8': { name: '艮', direction: '东北', element: 'tu' },
  '9': { name: '离', direction: '正南', element: 'huo' }
};

const JIU_XING = {
  '天蓬': { alias: '贪狼', element: 'shui', feature: '主智慧、口才、机变' },
  '天芮': { alias: '武曲', element: 'tu', feature: '主稳重、忠厚、坚韧' },
  '天冲': { alias: '禄存', element: 'mu', feature: '主冲击、变化、快速' },
  '天辅': { alias: '文曲', element: 'mu', feature: '主扶助、支持、辅佐' },
  '天禽': { alias: '天禽', element: 'tu', feature: '为中宫之神，主枢纽、核心' },
  '天心': { alias: '廉贞', element: 'jin', feature: '主决断、判断、果决' },
  '天柱': { alias: '破军', element: 'jin', feature: '主坚固、支撑、顶天立地' },
  '天任': { alias: '巨门', element: 'tu', feature: '主责任、重担、实际' },
  '天英': { alias: '左辅', element: 'huo', feature: '主才华、聪明、显贵' }
};

const BA_MEN = {
  '休门': { feature: '为吉门，主休养、安宁、平和', type: 'ji', element: 'shui' },
  '生门': { feature: '为吉门，主生发、成长、喜庆', type: 'ji', element: 'mu' },
  '伤门': { feature: '为凶门，主伤害、损失、疾病', type: 'xiong', element: 'mu' },
  '杜门': { feature: '为凶门，主阻塞、停滞、困难', type: 'xiong', element: 'tu' },
  '景门': { feature: '为吉门，主光明、展示、明亮', type: 'ji', element: 'huo' },
  '死门': { feature: '为凶门，主衰败、结束、死亡', type: 'xiong', element: 'tu' },
  '惊门': { feature: '为凶门，主惊吓、变故、突发', type: 'xiong', element: 'jin' },
  '开门': { feature: '为吉门，主通达、顺畅、开始', type: 'ji', element: 'jin' }
};

const BA_SHEN = {
  '值符': { feature: '为贵神，主吉庆、贵人、福星', type: 'ji' },
  '腾蛇': { feature: '为凶神，主口舌是非、波动起伏', type: 'xiong' },
  '太阴': { feature: '为吉神，主柔和、隐藏、内敛', type: 'ji' },
  '六合': { feature: '为吉神，主和谐、团结、合作', type: 'ji' },
  '白虎': { feature: '为凶神，主凶猛、伤害、灾祸', type: 'xiong' },
  '玄武': { feature: '为凶神，主隐秘、盗窃、欺诈', type: 'xiong' },
  '九地': { feature: '为吉神，主地利、丰收、稳固', type: 'ji' },
  '九天': { feature: '为吉神，主高升、贵人、成功', type: 'ji' }
};

// 八神顺序
const SHEN_ORDER = ['值符', '腾蛇', '太阴', '六合', '白虎', '玄武', '九地', '九天'];

// 九星原位分布
const BASIC_XING = {
  '1': '天蓬', '8': '天任', '3': '天冲', '4': '天辅',
  '9': '天英', '2': '天芮', '7': '天柱', '6': '天心', '5': '天禽'
};

// 八门原位分布
const BASIC_MEN = {
  '1': '休门', '8': '生门', '3': '伤门', '4': '杜门',
  '9': '景门', '2': '死门', '7': '惊门', '6': '开门', '5': ''
};

// 节气与局数映射
const JIE_QI_JU_SUAN = [
  { jieqi: '冬至', type: 'yang', numbers: '174' },
  { jieqi: '惊蛰', type: 'yang', numbers: '174' },
  { jieqi: '小寒', type: 'yang', numbers: '285' },
  { jieqi: '大寒', type: 'yang', numbers: '396' },
  { jieqi: '春分', type: 'yang', numbers: '396' },
  { jieqi: '雨水', type: 'yang', numbers: '963' },
  { jieqi: '清明', type: 'yang', numbers: '417' },
  { jieqi: '立夏', type: 'yang', numbers: '417' },
  { jieqi: '立春', type: 'yang', numbers: '852' },
  { jieqi: '谷雨', type: 'yang', numbers: '528' },
  { jieqi: '小满', type: 'yang', numbers: '528' },
  { jieqi: '芒种', type: 'yang', numbers: '639' },
  { jieqi: '夏至', type: 'yin', numbers: '936' },
  { jieqi: '白露', type: 'yin', numbers: '936' },
  { jieqi: '小暑', type: 'yin', numbers: '825' },
  { jieqi: '大暑', type: 'yin', numbers: '714' },
  { jieqi: '秋分', type: 'yin', numbers: '714' },
  { jieqi: '立秋', type: 'yin', numbers: '258' },
  { jieqi: '寒露', type: 'yin', numbers: '693' },
  { jieqi: '立冬', type: 'yin', numbers: '693' },
  { jieqi: '处暑', type: 'yin', numbers: '147' },
  { jieqi: '霜降', type: 'yin', numbers: '582' },
  { jieqi: '小雪', type: 'yin', numbers: '582' },
  { jieqi: '大雪', type: 'yin', numbers: '471' }
];

// 五行生克关系
const WU_XING = {
  '天心': 'jin', '天蓬': 'shui', '天任': 'tu', '天冲': 'mu', '天辅': 'mu',
  '天英': 'huo', '天芮': 'tu', '天柱': 'jin', '天禽': 'tu',
  '戊': 'tu', '己': 'tu', '庚': 'jin', '辛': 'jin',
  '壬': 'shui', '癸': 'shui', '丁': 'huo', '丙': 'huo', '乙': 'mu', '甲': 'mu',
  '开门': 'jin', '休门': 'shui', '生门': 'mu', '伤门': 'mu',
  '杜门': 'tu', '景门': 'huo', '死门': 'tu', '惊门': 'jin'
};

// 五行克制表：key克制value
const KE_TABLE = {
  'jin': 'mu', 'mu': 'tu', 'tu': 'shui', 'shui': 'huo', 'huo': 'jin'
};

// ============ 核心计算函数 ============

function calculateJuShu(date, method = '时家') {
  const lunar = Lunar.fromDate(date);
  const solar = Solar.fromDate(date);

  let jieQiName;
  if (method === '时家' || method === '日家') {
    jieQiName = lunar.getPrevJieQi(true).getName();
  } else if (method === '月家') {
    jieQiName = lunar.getJieQiList()[lunar.getMonth() * 2].getName();
  } else {
    const year = lunar.getYear();
    const liChun = Lunar.fromYmd(year, 2, 4).getPrevJieQi(true);
    jieQiName = liChun.getName();
  }

  let ganZhi;
  if (method === '时家') ganZhi = lunar.getDayInGanZhi();
  else if (method === '日家') ganZhi = lunar.getDayInGanZhi();
  else if (method === '月家') ganZhi = lunar.getMonthInGanZhi();
  else ganZhi = lunar.getYearInGanZhi();

  const diZhi = ganZhi.substring(1);
  let yuan;
  if (['子', '午', '卯', '酉'].includes(diZhi)) yuan = 0;
  else if (['寅', '申', '巳', '亥'].includes(diZhi)) yuan = 1;
  else yuan = 2;

  const solarYear = solar.getYear();
  const month = solar.getMonth();
  const day = solar.getDay();

  // 用月日数字比较，避免Date对象时区问题
  // 冬至(12/22) → 夏至(6/21)前 = 阳遁
  // 夏至(6/21) → 冬至(12/22)前 = 阴遁
  let yinYangType;
  const monthDay = month * 100 + day;
  if (monthDay >= 1222 || monthDay < 621) {
    yinYangType = 'yang'; // 冬至到夏至前
  } else {
    yinYangType = 'yin'; // 夏至到冬至前
  }

  let juNumber = '1';
  for (const item of JIE_QI_JU_SUAN) {
    if (item.jieqi === jieQiName) {
      juNumber = item.numbers.charAt(yuan);
      break;
    }
  }

  return {
    jieQiName,
    type: yinYangType,
    number: juNumber,
    yuan: ['上元', '中元', '下元'][yuan],
    fullName: `${yinYangType === 'yin' ? '阴遁' : '阳遁'}${juNumber}局 (${['上元', '中元', '下元'][yuan]})`,
    formatCode: `${yinYangType}-${juNumber}`
  };
}

function getDiPan(type, num) {
  const result = {};
  if (type === 'yang') {
    let startGong = num.toString();
    if (num === 5) startGong = '2';
    const startIndex = LUO_SHU_ORDER.indexOf(startGong);
    for (let i = 0; i < 8; i++) {
      const gongIndex = (startIndex + i) % 8;
      const gong = LUO_SHU_ORDER[gongIndex];
      result[gong] = SAN_QI_LIU_YI[i];
    }
    result['5'] = result['2'];
  } else {
    let currentGong = num;
    for (let i = 0; i < 9; i++) {
      result[currentGong.toString()] = SAN_QI_LIU_YI[i];
      currentGong--;
      if (currentGong === 0) currentGong = 9;
    }
  }
  return result;
}

function getXunShou(lunar, method = '时家') {
  let ganZhi;
  if (method === '时家') ganZhi = lunar.getTimeInGanZhi();
  else if (method === '日家') ganZhi = lunar.getDayInGanZhi();
  else if (method === '月家') ganZhi = lunar.getMonthInGanZhi();
  else ganZhi = lunar.getYearInGanZhi();

  const xunShouMap = {
    '甲子': '戊', '甲戌': '己', '甲申': '庚',
    '甲午': '辛', '甲辰': '壬', '甲寅': '癸'
  };

  const diZhiIndex = DI_ZHI.indexOf(ganZhi.substring(1));
  const tianGanIndex = TIAN_GAN.indexOf(ganZhi.substring(0, 1));
  const offset = (tianGanIndex - diZhiIndex + 10) % 10;

  const xunStartDiZhi = DI_ZHI[diZhiIndex];
  const xunStartTianGan = TIAN_GAN[offset];
  const xunKey = xunStartTianGan + xunStartDiZhi;

  return xunShouMap[xunKey] || '戊';
}

function distributeTianPan(diPan, xunShou, shiGan, type) {
  const result = {};
  let zhiFuGong = null;
  for (const gong in diPan) {
    if (diPan[gong] === xunShou && gong !== '5') { zhiFuGong = gong; break; }
  }
  if (!zhiFuGong) zhiFuGong = '2';

  let shiGanGong = null;
  for (const gong in diPan) {
    if (diPan[gong] === shiGan && gong !== '5') { shiGanGong = gong; break; }
  }
  if (!shiGanGong && shiGan === '甲') shiGanGong = zhiFuGong;
  if (!shiGanGong) shiGanGong = '2';

  const zhiFuIndex = LUO_SHU_ORDER.indexOf(zhiFuGong);
  const shiGanIndex = LUO_SHU_ORDER.indexOf(shiGanGong);

  let steps;
  if (type === 'yang') steps = (shiGanIndex - zhiFuIndex + 8) % 8;
  else steps = (zhiFuIndex - shiGanIndex + 8) % 8;

  for (let i = 0; i < 8; i++) {
    const diPanGong = LUO_SHU_ORDER[i];
    const diPanGan = diPan[diPanGong];
    let tianPanIndex;
    if (type === 'yang') tianPanIndex = (i + steps) % 8;
    else tianPanIndex = (i - steps + 8) % 8;
    const tianPanGong = LUO_SHU_ORDER[tianPanIndex];
    result[tianPanGong] = diPanGan;
  }
  result['5'] = result['2'] || '戊';
  return result;
}

function distributeJiuXing(diPan, xunShou, shiGan) {
  let zhiFuGong = '';
  for (const gong in diPan) {
    if (diPan[gong] === xunShou && gong !== '5') { zhiFuGong = gong; break; }
  }
  if (!zhiFuGong) zhiFuGong = '2';

  const zhiFuXing = BASIC_XING[zhiFuGong];

  if (!shiGan) return { zhiFuGong, zhiFuXing, zhiFuLuoGong: zhiFuGong, jiuXing: { ...BASIC_XING } };

  let luoGong = '';
  for (const gong in diPan) {
    if (diPan[gong] === shiGan && gong !== '5') { luoGong = gong; break; }
  }
  if (!luoGong) luoGong = zhiFuGong;

  const jiuXing = {};
  const zhiFuIdx = LUO_SHU_ORDER.indexOf(zhiFuGong);
  const luoGongIdx = LUO_SHU_ORDER.indexOf(luoGong);
  const steps = (luoGongIdx - zhiFuIdx + 8) % 8;

  for (let i = 0; i < 8; i++) {
    const origGong = LUO_SHU_ORDER[i];
    const newIdx = (i + steps) % 8;
    const newGong = LUO_SHU_ORDER[newIdx];
    if (origGong === '2') jiuXing[newGong] = '禽芮';
    else jiuXing[newGong] = BASIC_XING[origGong];
  }
  jiuXing['5'] = '';

  return { zhiFuGong, zhiFuXing, zhiFuLuoGong: luoGong, jiuXing };
}

function distributeBaMen(zhiFuGong, shiGan, diPan, type = 'yang') {
  const zhiShiMen = BASIC_MEN[zhiFuGong] || '';

  let luoGong = '';
  for (const gong in diPan) {
    if (diPan[gong] === shiGan && gong !== '5') { luoGong = gong; break; }
  }
  if (!luoGong) luoGong = zhiFuGong;

  const baMen = {};
  baMen['5'] = '';

  const zhiFuIdx = LUO_SHU_ORDER.indexOf(zhiFuGong);
  const luoGongIdx = LUO_SHU_ORDER.indexOf(luoGong);
  const baseSteps = (luoGongIdx - zhiFuIdx + 8) % 8;
  const steps = (baseSteps * 2) % 8;

  let zhiShiLuoGong = '';
  for (let i = 0; i < 8; i++) {
    const origGong = LUO_SHU_ORDER[i];
    const origMen = BASIC_MEN[origGong];
    let newIdx;
    if (type === 'yang') newIdx = (i + steps) % 8;
    else newIdx = (i - steps + 8) % 8;
    const newGong = LUO_SHU_ORDER[newIdx];
    baMen[newGong] = origMen;
    if (origMen === zhiShiMen) zhiShiLuoGong = newGong;
  }

  return { zhiShiGong: zhiShiLuoGong || luoGong, zhiShiMen, baMen };
}

function distributeBaShen(zhiFuGong, type = 'yang') {
  const clockwiseOrder = ['1', '8', '3', '4', '9', '2', '7', '6'];
  const counterClockwiseOrder = ['1', '6', '7', '2', '9', '4', '3', '8'];
  const gongOrder = type === 'yang' ? clockwiseOrder : counterClockwiseOrder;

  const baShen = { '1': '', '2': '', '3': '', '4': '', '5': '', '6': '', '7': '', '8': '', '9': '' };

  let startGong = zhiFuGong;
  if (startGong === '5') startGong = '2';

  baShen[startGong] = '值符';
  const startIdx = gongOrder.indexOf(startGong);
  if (startIdx !== -1) {
    for (let i = 1; i < gongOrder.length; i++) {
      const gong = gongOrder[(startIdx + i) % gongOrder.length];
      baShen[gong] = SHEN_ORDER[i];
    }
  }
  return baShen;
}

function calculateAnGan(baMen, diPan, type) {
  const anGan = {};
  const menToOrigGong = {};
  for (const gong in BASIC_MEN) {
    if (BASIC_MEN[gong]) menToOrigGong[BASIC_MEN[gong]] = gong;
  }

  for (const gong in baMen) {
    if (gong === '5' || !baMen[gong]) { anGan[gong] = ''; continue; }
    const origGong = menToOrigGong[baMen[gong]];
    anGan[gong] = origGong ? (diPan[origGong] || '') : '';
  }
  return anGan;
}

function getKongWang(lunar, method = '时家') {
  let ganZhi;
  if (method === '时家') ganZhi = lunar.getTimeInGanZhi();
  else if (method === '日家') ganZhi = lunar.getDayInGanZhi();
  else if (method === '月家') ganZhi = lunar.getMonthInGanZhi();
  else ganZhi = lunar.getYearInGanZhi();

  const diZhiIndex = DI_ZHI.indexOf(ganZhi.substring(1));
  const tianGanIndex = TIAN_GAN.indexOf(ganZhi.substring(0, 1));
  const offset = (tianGanIndex - diZhiIndex + 10) % 10;

  const xunEnd = (diZhiIndex - 1 + 12) % 12;
  const kongWang1 = DI_ZHI[(xunEnd + 1) % 12];
  const kongWang2 = DI_ZHI[(xunEnd + 2) % 12];
  return [kongWang1, kongWang2];
}

function getKongWangGong(kongWangZhi) {
  const zhiToGong = {
    '子': '1', '丑': '8', '寅': '8', '卯': '3', '辰': '3', '巳': '4',
    '午': '9', '未': '2', '申': '2', '酉': '7', '戌': '7', '亥': '6'
  };
  return kongWangZhi.map(z => zhiToGong[z] || '').filter(Boolean);
}

function getMaStar(lunar, method = '时家') {
  let ganZhi;
  if (method === '时家') ganZhi = lunar.getTimeInGanZhi();
  else if (method === '日家') ganZhi = lunar.getDayInGanZhi();
  else if (method === '月家') ganZhi = lunar.getMonthInGanZhi();
  else ganZhi = lunar.getYearInGanZhi();

  const diZhi = ganZhi.substring(1);
  let maZhi;
  if (['寅', '午', '戌'].includes(diZhi)) maZhi = '申';
  else if (['申', '子', '辰'].includes(diZhi)) maZhi = '寅';
  else if (['巳', '酉', '丑'].includes(diZhi)) maZhi = '亥';
  else maZhi = '巳';

  const zhiToGong = {
    '子': '1', '丑': '8', '寅': '8', '卯': '3', '辰': '3', '巳': '4',
    '午': '9', '未': '2', '申': '2', '酉': '7', '戌': '7', '亥': '6'
  };
  return { maZhi, maGong: zhiToGong[maZhi] || '' };
}

function getLuoGongGanZhi(lunar, method = '时家') {
  if (method === '时家') return lunar.getTimeInGanZhi().substring(0, 1);
  if (method === '日家') return lunar.getDayInGanZhi().substring(0, 1);
  if (method === '月家') return lunar.getMonthInGanZhi().substring(0, 1);
  return lunar.getYearInGanZhi().substring(0, 1);
}

function wuXingScore(element1, element2) {
  if (KE_TABLE[element1] === element2) return 1;
  if (KE_TABLE[element2] === element1) return -1;
  return 0;
}

function analyzeGong(gongNum, jiuXing, baMen, baShen) {
  const gong = String(gongNum);
  const xingName = jiuXing[gong] || '';
  const menName = baMen[gong] || '';
  const shenName = baShen[gong] || '';

  let score = 0;
  let details = [];

  // 九星评分
  if (xingName && xingName !== '禽芮') {
    const xingElement = WU_XING[xingName];
    const gongElement = JIU_GONG[gong]?.element;
    if (xingElement && gongElement) {
      const xs = wuXingScore(xingElement, gongElement);
      score += xs;
      if (xs > 0) details.push(`${xingName}克宫(+1)`);
      else if (xs < 0) details.push(`宫克${xingName}(-1)`);
      else details.push(`${xingName}与宫比和(0)`);
    }
  }

  // 八门评分
  if (menName) {
    const menType = BA_MEN[menName]?.type;
    if (menType === 'ji') { score += 1; details.push(`${menName}吉(+1)`); }
    else if (menType === 'xiong') { score -= 1; details.push(`${menName}凶(-1)`); }
  }

  // 八神评分
  if (shenName) {
    const shenType = BA_SHEN[shenName]?.type;
    if (shenType === 'ji') { score += 1; details.push(`${shenName}吉(+1)`); }
    else if (shenType === 'xiong') { score -= 1; details.push(`${shenName}凶(-1)`); }
  }

  let jiXiong;
  if (score >= 2) jiXiong = '大吉';
  else if (score === 1) jiXiong = '小吉';
  else if (score === 0) jiXiong = '平';
  else if (score === -1) jiXiong = '小凶';
  else jiXiong = '大凶';

  return { gongNum, xingName, menName, shenName, score, jiXiong, details };
}

function overallAnalysis(jiuGongAnalysis, zhiFuGong, zhiShiGong, purpose) {
  const gongNames = { '1': '坎宫(北)', '2': '坤宫(西南)', '3': '震宫(东)', '4': '巽宫(东南)', '5': '中宫', '6': '乾宫(西北)', '7': '兑宫(西)', '8': '艮宫(东北)', '9': '离宫(南)' };

  const bestGong = Object.values(jiuGongAnalysis).reduce((best, g) => g.score > best.score ? g : best);
  const worstGong = Object.values(jiuGongAnalysis).reduce((worst, g) => g.score < worst.score ? g : worst);

  const purposeMap = {
    '事业': ['6', '9', '1'], '财运': ['8', '6', '9'],
    '婚姻': ['2', '7', '9'], '健康': ['1', '3', '8'],
    '学业': ['4', '9', '1'], '综合': ['6', '9', '8']
  };
  const focusGongs = purposeMap[purpose] || purposeMap['综合'];

  let suggestion = '';
  if (bestGong.score >= 2) {
    suggestion += `最吉方位：${gongNames[String(bestGong.gongNum)]}，`;
    suggestion += `${bestGong.xingName}${bestGong.menName}${bestGong.shenName}组合，得分${bestGong.score}。`;
  }
  if (worstGong.score <= -2) {
    suggestion += `最凶方位：${gongNames[String(worstGong.gongNum)]}，`;
    suggestion += `${worstGong.xingName}${worstGong.menName}${worstGong.shenName}组合，得分${worstGong.score}，宜避。`;
  }

  return { bestGong: bestGong.gongNum, worstGong: worstGong.gongNum, focusGongs, suggestion };
}

// ============ 主计算函数 ============

function calculate(date, opts = {}) {
  const method = opts.method || '时家';
  const purpose = opts.purpose || '综合';

  const lunar = Lunar.fromDate(date);
  const solar = Solar.fromDate(date);

  const siZhu = {
    year: lunar.getYearInGanZhi(),
    month: lunar.getMonthInGanZhi(),
    day: lunar.getDayInGanZhi(),
    time: lunar.getTimeInGanZhi()
  };

  const juShu = calculateJuShu(date, method);
  const xunShou = getXunShou(lunar, method);
  const luoGongGan = getLuoGongGanZhi(lunar, method);
  const kongWangZhi = getKongWang(lunar, method);
  const kongWangGong = getKongWangGong(kongWangZhi);
  const maStar = getMaStar(lunar, method);

  const diPan = getDiPan(juShu.type, parseInt(juShu.number));
  const tianPan = distributeTianPan(diPan, xunShou, luoGongGan, juShu.type);
  const jiuXingResult = distributeJiuXing(diPan, xunShou, luoGongGan);
  const baMenResult = distributeBaMen(jiuXingResult.zhiFuGong, luoGongGan, diPan, juShu.type);
  const baShen = distributeBaShen(jiuXingResult.zhiFuLuoGong || jiuXingResult.zhiFuGong, juShu.type);
  const anGan = calculateAnGan(baMenResult.baMen, diPan, juShu.type);

  const jiuGongAnalysis = {};
  for (let i = 1; i <= 9; i++) {
    jiuGongAnalysis[i] = analyzeGong(i, jiuXingResult.jiuXing, baMenResult.baMen, baShen);
  }

  const analysis = overallAnalysis(jiuGongAnalysis, jiuXingResult.zhiFuGong, baMenResult.zhiShiGong, purpose);

  return {
    basicInfo: {
      solar: solar.toFullString(),
      lunar: lunar.toString(),
      method, purpose
    },
    siZhu,
    juShu,
    xunShou,
    luoGongGan,
    diPan,
    tianPan,
    jiuXing: jiuXingResult.jiuXing,
    baMen: baMenResult.baMen,
    baShen,
    anGan,
    zhiFu: { gong: jiuXingResult.zhiFuLuoGong || jiuXingResult.zhiFuGong, xing: jiuXingResult.zhiFuXing },
    zhiShi: { gong: baMenResult.zhiShiGong, men: baMenResult.zhiShiMen },
    kongWang: { zhi: kongWangZhi, gong: kongWangGong },
    maStar,
    jiuGongAnalysis,
    analysis
  };
}

// ============ CLI入口 ============

if (require.main === module) {
  const args = process.argv.slice(2);
  let date;

  if (args.length >= 2) {
    date = new Date(`${args[0]}T${args[1]}`);
  } else if (args.length === 1) {
    date = new Date(args[0]);
  } else {
    date = new Date();
  }

  if (isNaN(date.getTime())) {
    console.error('无效的日期时间，请使用格式: YYYY-MM-DD HH:mm');
    process.exit(1);
  }

  const result = calculate(date, { method: '时家', purpose: '综合' });
  console.log(JSON.stringify(result, null, 2));
}

module.exports = { calculate, JIU_GONG, JIU_XING, BA_MEN, BA_SHEN, WU_XING };
