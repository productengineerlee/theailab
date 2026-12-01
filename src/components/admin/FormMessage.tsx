import type { FormState } from "@/app/actions/admin"
import { cn } from "@/lib/utils"

export function FormMessage({ state }: { state: FormState }) {
  if (state.status === "idle" || !state.message) return null
  return (
    <p
      role={state.status === "error" ? "alert" : "status"}
      className={cn(
        "rounded-md p-3 text-sm",
        state.status === "error" ? "bg-destructive/10 text-destructive" : "bg-emerald-50 text-emerald-700",
      )}
    >
      {state.message}
    </p>
  )
}
