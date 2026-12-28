"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CsvDownloadProps {
  filename: string
  rows: string[][]
}

/** 엑셀에서 수식으로 실행되지 않게, 수식 기호로 시작하는 값에는 작은따옴표를 붙입니다. */
const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replaceAll('"', '""')}"`

/** 표를 엑셀에서 열 수 있는 CSV로 내려받습니다. (한글이 깨지지 않게 BOM을 붙입니다) */
export function CsvDownload({ filename, rows }: CsvDownloadProps) {
  const download = () => {
    const blob = new Blob(["\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" })
    const a = document.createElement("a")
    a.href = URL.createObjectURL(blob)
    a.download = filename
    a.click()
    URL.revokeObjectURL(a.href)
  }
  return (
    <Button type="button" variant="outline" size="sm" onClick={download} disabled={rows.length < 2}>
      <Download /> 엑셀용 내려받기
    </Button>
  )
}
