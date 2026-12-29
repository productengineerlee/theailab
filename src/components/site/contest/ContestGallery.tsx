"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { knsu2026 } from "@/content/site"

const t = knsu2026.photos

interface ContestGalleryProps {
  photos: { src: string; width: number; height: number; caption: string | null }[]
}

/** 시상식 사진. 누르면 크게 보고, 좌우 화살표로 넘깁니다. */
export function ContestGallery({ photos }: ContestGalleryProps) {
  const [index, setIndex] = useState<number | null>(null)
  const photo = index === null ? null : photos[index]
  const move = (step: number) => setIndex((i) => (i === null ? null : (i + step + photos.length) % photos.length))

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button type="button" onClick={() => setIndex(i)} className="block w-full overflow-hidden rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
              <Image src={p.src} alt={p.caption ?? `${t.alt} ${i + 1}`} width={p.width} height={p.height} unoptimized className="aspect-[4/3] w-full bg-muted object-cover transition hover:scale-[1.02]" />
            </button>
            {p.caption && <p className="mt-2 text-sm text-muted-foreground">{p.caption}</p>}
          </li>
        ))}
      </ul>
      <Dialog open={photo !== null} onOpenChange={(open) => !open && setIndex(null)}>
        {photo && (
          <DialogContent
            showCloseButton={false}
            aria-describedby={undefined}
            className="gap-3 p-3 sm:max-w-4xl"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") move(-1)
              if (e.key === "ArrowRight") move(1)
            }}
          >
            <Image src={photo.src} alt={photo.caption ?? t.alt} width={photo.width} height={photo.height} unoptimized className="max-h-[75vh] w-full rounded-md object-contain" />
            <div className="flex items-center justify-between gap-3">
              <DialogTitle className="min-w-0 text-sm font-medium break-words">{photo.caption ?? t.alt}</DialogTitle>
              <div className="flex shrink-0 gap-2">
                {photos.length > 1 && (
                  <>
                    <Button type="button" size="icon" variant="outline" aria-label={t.prev} onClick={() => move(-1)}>
                      <ChevronLeft />
                    </Button>
                    <Button type="button" size="icon" variant="outline" aria-label={t.next} onClick={() => move(1)}>
                      <ChevronRight />
                    </Button>
                  </>
                )}
                <DialogClose asChild>
                  <Button type="button" size="icon" variant="outline" aria-label={t.close}>
                    <X />
                  </Button>
                </DialogClose>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  )
}
