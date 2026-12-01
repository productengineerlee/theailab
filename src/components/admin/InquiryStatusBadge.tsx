import { Badge } from "@/components/ui/badge"
import { INQUIRY_STATUS_LABEL, type InquiryStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

const style: Record<InquiryStatus, string> = {
  new: "bg-brand text-brand-foreground",
  contacting: "bg-amber-100 text-amber-800",
  done: "bg-emerald-100 text-emerald-800",
  on_hold: "bg-muted text-muted-foreground",
}

export function InquiryStatusBadge({ status }: { status: InquiryStatus }) {
  return <Badge className={cn("border-0", style[status])}>{INQUIRY_STATUS_LABEL[status]}</Badge>
}
