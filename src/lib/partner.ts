import { bootcampPartner } from "@/content/site"
import type { PartnerWay } from "@/lib/types"

/** 참여 방식·기관 유형·직무 코드 → 화면에 보이는 이름 */
export const wayLabel = (w: PartnerWay | string) => bootcampPartner.ways.find((x) => x.value === w)?.title ?? w
export const orgTypeLabel = (v: string) => bootcampPartner.orgTypes.find((x) => x.value === v)?.label ?? v
export const internRoleLabel = (v: string) => bootcampPartner.intern.roles.find((x) => x.value === v)?.label ?? v
