/**
 * Kiểm tra dữ liệu lá số do client gửi lên (dùng chung cho các route AI).
 * Kiểm sâu cấu trúc và kiểu để describeChart không bao giờ gặp dữ liệu hỏng; nội dung chuỗi vẫn
 * phải qua clean() khi đưa vào prompt.
 */

import type { ZiweiChart } from '@/lib/ziwei/types';

const MAX_STARS_PER_PALACE = 40;
const MAX_DAXIANS = 15;
const MAX_SELF_SIHUA = 8;
const MAX_BORROWED_STARS = 20;

type Rec = Record<string, unknown>;

const isRec = (v: unknown): v is Rec => !!v && typeof v === 'object' && !Array.isArray(v);
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isStr = (v: unknown, max = 40): v is string => typeof v === 'string' && v.length <= max;
const isIntIn = (v: unknown, lo: number, hi: number): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi;
const optional = (v: unknown, test: (x: unknown) => boolean): boolean => v === undefined || test(v);
const isArrayOf = (v: unknown, max: number, test: (x: unknown) => boolean): v is unknown[] =>
  Array.isArray(v) && v.length <= max && v.every(test);

function isStar(v: unknown): boolean {
  return isRec(v)
    && isStr(v.name)
    && optional(v.type, x => isStr(x, 10))
    && optional(v.siHua, x => isStr(x, 4))
    && optional(v.brightnessRaw, x => isStr(x, 4));
}

function isPalace(v: unknown): boolean {
  if (!isRec(v)) return false;
  return isIntIn(v.branch, 0, 11)
    && isIntIn(v.stem, 0, 9)
    && isStr(v.name, 20)
    && isArrayOf(v.stars, MAX_STARS_PER_PALACE, isStar)
    && optional(v.daXianAge, x => Array.isArray(x) && x.length === 2 && x.every(isNum))
    && optional(v.selfSihua, x =>
      isArrayOf(x, MAX_SELF_SIHUA, m => isRec(m) && isStr(m.siHua, 4) && isStr(m.starName)))
    && optional(v.borrowedFromName, x => isStr(x, 20))
    && optional(v.borrowedStars, x => isArrayOf(x, MAX_BORROWED_STARS, s => isStr(s)));
}

function isBirthInfo(v: unknown): boolean {
  return isRec(v)
    && isNum(v.year) && isNum(v.month) && isNum(v.day)
    && isIntIn(v.hour, 0, 11)
    && (v.gender === 'male' || v.gender === 'female');
}

function isLunarInfo(v: unknown): boolean {
  return isRec(v)
    && isNum(v.lunarYear) && isNum(v.lunarMonth) && isNum(v.lunarDay)
    && isIntIn(v.yearStem, 0, 9)
    && isIntIn(v.yearBranch, 0, 11)
    && optional(v.fourPillars, x => Array.isArray(x) && x.length === 4 && x.every(p => isStr(p, 8)));
}

function isDaXian(v: unknown): boolean {
  if (!isRec(v)) return false;
  return isNum(v.startAge) && isNum(v.endAge) && isStr(v.palaceName, 20)
    && optional(v.palaceBranch, x => isIntIn(x, 0, 11))
    && optional(v.siHua, x => isRec(x) && isStr(x.lu) && isStr(x.quan) && isStr(x.ke) && isStr(x.ji));
}

/** Kiểm tra cấu trúc một lá số: 12 cung hợp lệ, thông tin sinh, âm lịch, đại hạn (tối đa 15). */
export function isChart(v: unknown): v is ZiweiChart {
  if (!isRec(v)) return false;
  return Array.isArray(v.palaces) && v.palaces.length === 12 && v.palaces.every(isPalace)
    && isBirthInfo(v.birthInfo)
    && isLunarInfo(v.lunarInfo)
    && isArrayOf(v.daXians, MAX_DAXIANS, isDaXian)
    && isIntIn(v.mingGongBranch, 0, 11)
    && isIntIn(v.shenGongBranch, 0, 11)
    && isNum(v.currentAge)
    && isStr(v.wuxingJuName, 20)
    && optional(v.mingZhu, x => isStr(x))
    && optional(v.shenZhu, x => isStr(x))
    && optional(v.yinYangGender, x => isStr(x, 10));
}
