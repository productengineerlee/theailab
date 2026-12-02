"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

interface PhotoGalleryProps {
  photos: string[]
  /** 사진 대체 텍스트 앞에 붙는 이름. 예: "A대학교 교육 현장" */
  label: string
}

/** 현장 사진 모음. 첫 사진을 크게 보여 주고, 누르면 크게 넘겨 볼 수 있습니다. */
export function PhotoGallery({ photos, label }: PhotoGalleryProps) {
  const [open, setOpen] = useState<number | null>(null)
  if (photos.length === 0) return null

  const shown = photos.slice(0, 5)
  const rest = photos.length - shown.length
  const move = (d: number) => setOpen((i) => (i == null ? i : (i + d + photos.length) % photos.length))

  return (
    <>
      <ul
        className={cn(
          "grid gap-2 md:gap-3",
          shown.length === 1 && "grid-cols-1",
          shown.length === 2 && "grid-cols-2",
          shown.length >= 3 && "grid-cols-2 md:h-[30rem] md:grid-cols-4 md:grid-rows-2",
        )}
      >
        {shown.map((src, i) => {
          const isLead = i === 0 && shown.length >= 3
          const isLast = i === shown.length - 1 && rest > 0
          return (
            <li
              key={`${i}-${src}`}
              className={cn(
                isLead && "col-span-2 md:row-span-2",
                // 사진이 3~4장이면 마지막 칸이 비지 않게 가로로 넓힙니다.
                shown.length === 3 && i > 0 && "md:col-span-2",
                shown.length === 4 && i === 3 && "md:col-span-2",
              )}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block size-full overflow-hidden rounded-xl bg-muted"
                aria-label={`${label} 사진 ${i + 1} 크게 보기`}
              >
                <Image
                  src={src}
                  alt={`${label} ${i + 1}`}
                  width={1200}
                  height={900}
                  unoptimized
                  className={cn(
                    "size-full object-cover transition duration-300 group-hover:scale-105",
                    shown.length <= 2 ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-auto",
                  )}
                />
                {isLast && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-lg font-semibold text-white">
                    +{rest}장 더 보기
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <Dialog open={open != null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-5xl border-0 bg-black p-0 sm:max-w-5xl">
          <DialogTitle className="sr-only">{label} 사진</DialogTitle>
          {open != null && (
            <div className="relative">
              <Image
                src={photos[open]}
                alt={`${label} ${open + 1}`}
                width={1600}
                height={1200}
                unoptimized
                className="max-h-[80vh] w-full rounded-lg object-contain"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-white/80 p-2 hover:bg-white"
                    aria-label="이전 사진"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-white/80 p-2 hover:bg-white"
                    aria-label="다음 사진"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                  <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
                    {open + 1} / {photos.length}
                  </p>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
