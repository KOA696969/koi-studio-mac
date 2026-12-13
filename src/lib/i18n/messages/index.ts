import type { Locale } from "../config";
import { common } from "./common";
import { home } from "./home";
import { start } from "./start";
import { topic } from "./topic";
import { newProject } from "./newProject";
import { clone } from "./clone";
import { batch } from "./batch";
import { products } from "./products";
import { settings } from "./settings";
import { generationSettings } from "./generationSettings";
import { showcase } from "./showcase";
import { script } from "./script";
import { assets } from "./assets";
import { video } from "./video";
import { exportPage } from "./exportPage";
import { projectsPage } from "./projectsPage";
import { presenters } from "./presenters";
import { mediaLab } from "./mediaLab";
import { production } from "./production";
import { transcript } from "./transcript";
import { materials } from "./materials";

// 翻译覆盖层：新增语种的词条以 JSON 存放，缺失的 key 自动回落到英文
import zhHant from "../locales/zhHant.json";
import ja from "../locales/ja.json";
import ko from "../locales/ko.json";
import es from "../locales/es.json";
import pt from "../locales/pt.json";
import fr from "../locales/fr.json";
import de from "../locales/de.json";
import ru from "../locales/ru.json";
import ar from "../locales/ar.json";
import th from "../locales/th.json";
import vi from "../locales/vi.json";

// 所有命名空间集中注册（新增页面时在此追加一行）
const namespaces = {
  common,
  home,
  start,
  topic,
  newProject,
  clone,
  batch,
  products,
  settings,
  generationSettings,
  showcase,
  script,
  assets,
  video,
  exportPage,
  projectsPage,
  presenters,
  mediaLab,
  production,
  transcript,
  materials,
};

type Dict = Record<string, string>;
type Overrides = Record<string, Record<string, string | null>>;

const overrides: Record<string, Overrides> = {
  "zh-Hant": zhHant as unknown as Overrides,
  ja: ja as unknown as Overrides,
  ko: ko as unknown as Overrides,
  es: es as unknown as Overrides,
  pt: pt as unknown as Overrides,
  fr: fr as unknown as Overrides,
  de: de as unknown as Overrides,
  ru: ru as unknown as Overrides,
  ar: ar as unknown as Overrides,
  th: th as unknown as Overrides,
  vi: vi as unknown as Overrides,
};

/**
 * 组装某个语种的完整词表。
 * - zh：直接用中文原文
 * - en：直接用英文原文
 * - 其他语种：以英文为底，叠加该语种已翻译的条目（未翻译的 key 显示英文而不是留空）
 */
function buildLocale(locale: Locale): Record<string, Dict> {
  const result: Record<string, Dict> = {};
  const ov = overrides[locale];
  for (const [ns, m] of Object.entries(namespaces)) {
    if (locale === "zh") {
      result[ns] = (m as { zh: Dict }).zh;
      continue;
    }
    const en = (m as { en: Dict }).en;
    if (locale === "en") {
      result[ns] = en;
      continue;
    }
    // 其他语种：英文打底 + 该语种覆盖层（未翻译 key 显示英文，不留空）
    const layer = ov?.[ns] ?? {};
    const merged: Dict = { ...en };
    for (const [k, v] of Object.entries(layer)) {
      if (typeof v === "string" && v.trim()) merged[k] = v;
    }
    result[ns] = merged;
  }
  return result;
}

/** messages[locale][namespace][key] = 翻译文本 */
export const messages: Record<Locale, Record<string, Dict>> = {
  zh: buildLocale("zh"),
  "zh-Hant": buildLocale("zh-Hant"),
  en: buildLocale("en"),
  ja: buildLocale("ja"),
  ko: buildLocale("ko"),
  es: buildLocale("es"),
  pt: buildLocale("pt"),
  fr: buildLocale("fr"),
  de: buildLocale("de"),
  ru: buildLocale("ru"),
  ar: buildLocale("ar"),
  th: buildLocale("th"),
  vi: buildLocale("vi"),
};