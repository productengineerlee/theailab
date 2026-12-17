"use client"

import Image from "next/image"
import { useState } from "react"
import { FileText, Plus, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { CaseOutput, CurriculumRow } from "@/lib/types"

/** 줄을 더하고 지울 수 있는 목록. 각 줄에 고정 key를 붙여 입력값이 섞이지 않게 합니다. */
function useRows<T>(initial: T[], empty: T) {
  const [rows, setRows] = useState(() =>
    (initial.length > 0 ? initial : [empty]).map((value, key) => ({ key, value })),
  )
  return {
    rows,
    add: () => setRows((r) => [...r, { key: Math.max(-1, ...r.map((x) => x.key)) + 1, value: empty }]),
    remove: (key: number) => setRows((r) => r.filter((x) => x.key !== key)),
  }
}

function fileName(url: string) {
  try {
    const u = new URL(url)
    return u.searchParams.get("download") || decodeURIComponent(u.pathname.split("/").pop() ?? "")
  } catch {
    return url
  }
}

/* ───────────── 과정 구성표 ───────────── */

const emptyRow: CurriculumRow = { session: "", time: "", topic: "", content: "" }

interface CurriculumEditorProps {
  initial: CurriculumRow[]
  title?: string
  description?: string
  /** 구분·시간 칸 예시 */
  placeholders?: { session: string; time: string }
}

export function CurriculumEditor({
  initial,
  title = "과정 구성표",
  description = "상세 페이지에 표로 보입니다. 비워 둔 줄은 저장하지 않습니다.",
  placeholders = { session: "1일차", time: "3시간" },
}: CurriculumEditorProps) {
  const { rows, add, remove } = useRows(initial, emptyRow)
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="hidden grid-cols-[6rem_6rem_1fr_1.4fr_2.25rem] gap-2 px-1 text-xs font-medium text-muted-foreground md:grid">
          <span>구분</span>
          <span>시간</span>
          <span>주제</span>
          <span>세부 내용</span>
        </div>
        {rows.map(({ key, value }, i) => (
          <div key={key} className="grid gap-2 rounded-lg border p-3 md:grid-cols-[6rem_6rem_1fr_1.4fr_2.25rem] md:border-0 md:p-0">
            <Input name="curSession" defaultValue={value.session} placeholder={placeholders.session} aria-label={`${i + 1}행 구분`} />
            <Input name="curTime" defaultValue={value.time} placeholder={placeholders.time} aria-label={`${i + 1}행 시간`} />
            <Input name="curTopic" defaultValue={value.topic} placeholder="AI 에이전트 원리" aria-label={`${i + 1}행 주제`} />
            <Input name="curContent" defaultValue={value.content} placeholder="세부 내용" aria-label={`${i + 1}행 세부 내용`} />
            <Button type="button" variant="ghost" size="icon" onClick={() => remove(key)} aria-label={`${i + 1}행 삭제`}>
              <Trash2 />
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={add}>
          <Plus /> 줄 추가
        </Button>
      </CardContent>
    </Card>
  )
}

/* ───────────── 대표 결과물 ───────────── */

const emptyOutput: CaseOutput = { title: "", description: null, url: null, isFile: false }

function OutputRow({ value, index, onRemove }: { value: CaseOutput; index: number; onRemove: () => void }) {
  const [keptFile, setKeptFile] = useState(value.isFile ? value.url : null)
  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="flex items-start gap-2">
        <div className="grid flex-1 gap-3 md:grid-cols-2">
          <Input name="outTitle" defaultValue={value.title} placeholder="결과물 이름 *" aria-label={`결과물 ${index + 1} 이름`} />
          <Input
            name="outDesc"
            defaultValue={value.description ?? ""}
            placeholder="한 줄 설명"
            aria-label={`결과물 ${index + 1} 설명`}
          />
        </div>
        <Button type="button" variant="ghost" size="icon" onClick={onRemove} aria-label={`결과물 ${index + 1} 삭제`}>
          <Trash2 />
        </Button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Input
          name="outUrl"
          type="url"
          defaultValue={value.isFile ? "" : (value.url ?? "")}
          placeholder="링크 (https://…)"
          aria-label={`결과물 ${index + 1} 링크`}
        />
        <div className="space-y-1.5">
          <input type="hidden" name="outFileUrl" value={keptFile ?? ""} />
          {keptFile ? (
            <div className="flex h-9 items-center gap-2 rounded-md border bg-muted/40 px-3 text-sm">
              <FileText className="size-4 shrink-0 text-brand" />
              <span className="truncate">{fileName(keptFile)}</span>
              <button
                type="button"
                onClick={() => setKeptFile(null)}
                className="ml-auto text-muted-foreground hover:text-foreground"
                aria-label="올린 파일 지우기"
              >
                <X className="size-4" />
              </button>
            </div>
          ) : null}
          {/* 파일 칸은 줄마다 하나씩 있어야 순서가 맞습니다. 올린 파일이 있으면 숨깁니다. */}
          <Input name="outFile" type="file" aria-label={`결과물 ${index + 1} 파일`} className={keptFile ? "hidden" : ""} />
        </div>
      </div>
    </div>
  )
}

export function OutputsEditor({ initial }: { initial: CaseOutput[] }) {
  const { rows, add, remove } = useRows(initial, emptyOutput)
  return (
    <Card>
      <CardHeader>
        <CardTitle>대표 결과물</CardTitle>
        <CardDescription>
          파일(PDF·PPT·한글·엑셀·이미지 등 10MB 이하)을 올리거나 링크를 넣으세요. 둘 다 있으면 파일을 보여 줍니다.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {rows.map(({ key, value }, i) => (
          <OutputRow key={key} value={value} index={i} onRemove={() => remove(key)} />
        ))}
        <Button type="button" variant="outline" size="sm" onClick={add}>
          <Plus /> 결과물 추가
        </Button>
      </CardContent>
    </Card>
  )
}

/* ───────────── 현장 사진 ───────────── */

export function PhotosEditor({ initial }: { initial: string[] }) {
  const [photos, setPhotos] = useState(initial)
  return (
    <Card>
      <CardHeader>
        <CardTitle>현장 사진</CardTitle>
        <CardDescription>최대 12장, 한 장에 4MB 이하. 첫 사진이 크게 보입니다.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {photos.length > 0 && (
          <ul className="grid grid-cols-3 gap-2">
            {photos.map((url, i) => (
              <li key={`${i}-${url}`} className="relative">
                <input type="hidden" name="photos" value={url} />
                <Image
                  src={url}
                  alt={`현장 사진 ${i + 1}`}
                  width={160}
                  height={120}
                  unoptimized
                  className="aspect-[4/3] w-full rounded border object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhotos((p) => p.filter((x) => x !== url))}
                  className="absolute top-1 right-1 rounded-full bg-black/60 p-0.5 text-white hover:bg-black/80"
                  aria-label={`현장 사진 ${i + 1} 지우기`}
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <Input name="photoFiles" type="file" accept="image/*" multiple aria-label="현장 사진 추가" />
      </CardContent>
    </Card>
  )
}
