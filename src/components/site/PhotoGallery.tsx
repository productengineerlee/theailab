"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Expand } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

interface PhotoGalleryProps {
  photos: string[]
  /** 사진 대체 텍스트 앞에 붙는 이름. 예: "A대학교 교육 현장" */
  label: string
  className?: string
}

/** 현장 사진: 큰 사진 한 장 + 아래 썸네일. 큰 사진을 누르면 전체 화면으로 넘겨 봅니다. */
export function PhotoGallery({ photos, label, className }: PhotoGalleryProps) {
  const [current, setCurrent] = useState(0)
  const [zoom, setZoom] = useState(false)
  if (photos.length === 0) return null

  const count = photos.length
  const move = (d: number) => setCurrent((i) => (i + d + count) % count)

  const arrows =
    count > 1 && (
      <>
        {[
          { d: -1, Icon: ChevronLeft, side: "left-3", name: "이전 사진" },
          { d: 1, Icon: ChevronRight, side: "right-3", name: "다음 사진" },
        ].map(({ d, Icon, side, name }) => (
          <button
            key={d}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              move(d)
            }}
            className={cn(
              "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 shadow transition hover:bg-white",
              side,
            )}
            aria-label={name}
          >
            <Icon className="size-5" />
          </button>
        ))}
      </>
    )

  return (
    <div className={className}>
      {/* 큰 사진 */}
      <div className="group relative overflow-hidden rounded-2xl bg-muted">
        <button
          type="button"
          onClick={() => setZoom(true)}
          className="block w-full"
          aria-label={`${label} 사진 ${current + 1} 크게 보기`}
        >
          <Image
            src={photos[current]}
            alt={`${label} ${current + 1}`}
            width={1200}
            height={900}
            unoptimized
            className="aspect-[4/3] w-full object-cover"
          />
        </button>
        {arrows}
        <span className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
          <Expand className="size-3.5" /> {current + 1} / {count}
        </span>
      </div>

      {/* 썸네일 */}
      {count > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {photos.map((src, i) => (
            <li key={`${i}-${src}`}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`${label} 사진 ${i + 1} 보기`}
                aria-current={i === current}
                className={cn(
                  "block w-full overflow-hidden rounded-lg ring-2 ring-offset-2 transition",
                  i === current ? "ring-brand" : "ring-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Image
                  src={src}
                  alt=""
                  width={240}
                  height={180}
                  unoptimized
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-5xl border-0 bg-black p-0 sm:max-w-5xl">
          <DialogTitle className="sr-only">{label} 사진</DialogTitle>
          <div className="relative">
            <Image
              src={photos[current]}
              alt={`${label} ${current + 1}`}
              width={1600}
              height={1200}
              unoptimized
              className="max-h-[80vh] w-full rounded-lg object-contain"
            />
            {arrows}
            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
              {current + 1} / {count}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
