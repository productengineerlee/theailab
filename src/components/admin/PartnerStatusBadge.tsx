import { Badge } from "@/components/ui/badge"
import { PARTNER_STATUS_LABEL, type PartnerStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

const style: Record<PartnerStatus, string> = {
  new: "bg-brand text-brand-foreground",
  reviewing: "bg-amber-100 text-amber-800",
  agreed: "bg-emerald-100 text-emerald-800",
  on_hold: "bg-muted text-muted-foreground",
}

export function PartnerStatusBadge({ status }: { status: PartnerStatus }) {
  return <Badge className={cn("border-0", style[status])}>{PARTNER_STATUS_LABEL[status]}</Badge>
}
