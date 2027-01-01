/**
 * 서브도메인으로 따로 여는 구역 (예: camp.theailab.co → /bootcamp).
 *
 * - 구역마다 주소 환경변수(origin)를 넣어야 켜집니다. 비어 있으면 지금처럼 /bootcamp 주소로만 동작합니다.
 * - 켜지면: 서브도메인 요청은 basePath 아래 페이지를 보여 주고(rewrite),
 *   본 사이트의 basePath 주소는 서브도메인으로 보냅니다(redirect). 처리는 src/proxy.ts가 합니다.
 * - 새 구역(예: 고등학생 high.theailab.co)은 페이지를 만든 뒤 아래 목록에 한 줄 추가하고,
 *   Vercel 도메인·DNS와 환경변수만 더하면 됩니다.
 *
 * 환경변수 이름은 그대로 적어야 빌드 때 값이 들어갑니다. (process.env[변수] 형태는 안 됩니다)
 */
export interface Subsite {
  key: string
  /** 앱 안의 경로 (예: /bootcamp) */
  basePath: string
  /** 서브도메인 주소 (예: https://camp.theailab.co). 비어 있으면 이 구역은 꺼진 상태입니다. */
  origin: string | undefined
  /** 서브도메인에서 보여 줄 첫 단계 경로. 여기에 없는 경로는 본 사이트로 보냅니다. (새 페이지를 만들면 추가) */
  routes: readonly string[]
  /** 서브도메인에서 첫 화면이 없는 경로를 다른 경로로 보냅니다. */
  aliases?: Readonly<Record<string, string>>
}

export const SUBSITES: readonly Subsite[] = [
  {
    key: "camp",
    basePath: "/bootcamp",
    origin: clean(process.env.NEXT_PUBLIC_CAMP_ORIGIN),
    routes: ["schools", "ajou", "hanyang-erica", "pusan", "hightech", "youth", "consult", "universities", "companies", "partner"],
    aliases: {
      "/hightech": "/hightech/advanced",
      "/youth": "/youth/advanced",
      "/partner": "/companies/apply",
      // 학교별 페이지로 바꾸기 전에 보낸 구성안 주소 (next.config.ts에도 같은 이동이 있습니다)
      "/hightech/practical": "/ajou",
      "/hightech/practical/ajou-v3": "/ajou",
      "/hightech/practical/ajou-v4": "/ajou",
      "/hightech/practical/hanyang-erica": "/hanyang-erica",
      "/hightech/practical/bu-sociology": "/pusan",
      "/youth/practical/hanyang-erica": "/hanyang-erica/youth/practical",
    },
  },
  {
    key: "challenge",
    basePath: "/challenge",
    origin: clean(process.env.NEXT_PUBLIC_CHALLENGE_ORIGIN),
    routes: ["knsu-2026", "knsu-2027", "edu-poten", "consult"],
  },
  // 고등학생 과정을 만들면 주석을 풀고 src/app/(high)/high 아래에 페이지를 둡니다.
  // {
  //   key: "high",
  //   basePath: "/high",
  //   origin: clean(process.env.NEXT_PUBLIC_HIGH_ORIGIN),
  //   routes: [],
  // },
]

/** 본 사이트 주소. 서브도메인 화면에서 본 사이트로 가는 링크에 씁니다. */
export const mainOrigin = clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://www.theailab.co"

function clean(v: string | undefined) {
  const s = v?.trim().replace(/\/+$/, "")
  return s ? s : undefined
}

const active = () => SUBSITES.filter((s) => s.origin)

function underBase(path: string, base: string) {
  return path === base || path.startsWith(`${base}/`) || path.startsWith(`${base}?`) || path.startsWith(`${base}#`)
}

/** /bootcamp/consult?x → /consult?x */
export function stripBase(path: string, base: string) {
  const rest = path.slice(base.length)
  return rest === "" || rest.startsWith("?") || rest.startsWith("#") ? `/${rest}` : rest
}

/** 구역 페이지로 가는 링크. 서브도메인이 켜져 있으면 서브도메인 주소를, 아니면 그대로 돌려줍니다. */
export function subsiteHref(path: string) {
  const s = active().find((x) => underBase(path, x.basePath))
  return s ? `${s.origin}${stripBase(path, s.basePath)}` : path
}

/**
 * 서브도메인 화면에서 본 사이트로 가는 링크.
 * 서브도메인이 하나라도 켜져 있으면 본 사이트 주소를 붙이고(같은 '/'가 서브도메인 첫 화면이 되지 않게), 아니면 그대로 둡니다.
 */
export function mainHref(path: string) {
  if (active().length === 0) return path
  const sub = subsiteHref(path)
  return sub !== path ? sub : `${mainOrigin}${path}`
}

/** 요청 호스트에 맞는 켜진 구역 */
export function subsiteForHost(host: string | null) {
  if (!host) return undefined
  return active().find((s) => new URL(s.origin!).host === host)
}

/** 본 사이트 요청이 켜진 구역의 경로이면 그 구역 */
export function subsiteForPath(path: string) {
  return active().find((s) => underBase(path, s.basePath))
}

/** 현재 경로를 앱 안의 경로로 맞춥니다. (서브도메인에서 /consult → /bootcamp/consult) */
export function toAppPath(pathname: string, basePath: string) {
  if (underBase(pathname, basePath)) return pathname
  return pathname === "/" ? basePath : `${basePath}${pathname}`
}
