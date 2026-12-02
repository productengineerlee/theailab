import { Fragment } from "react"

interface SentenceLinesProps {
  children: React.ReactNode
}

/**
 * 설명 문장이 PC 화면(md 이상)에서 문장 중간에 어색하게 끊기지 않도록 합니다.
 * - 문구에 줄바꿈(\n)이 있으면, PC에서는 그 위치에서 줄을 바꿉니다.
 * - 없으면 문장마다 한 덩어리로 묶어, 한 줄에 다 들어가지 않으면 다음 줄로 통째로 넘기고,
 *   한 문장이 두 줄이 될 때는 줄 길이를 고르게 나눕니다.
 * 모바일에서는 자연스럽게 이어 씁니다.
 */
export function SentenceLines({ children }: SentenceLinesProps) {
  if (typeof children !== "string") return <>{children}</>

  if (children.includes("\n")) {
    return (
      <>
        {children.split("\n").map((line, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="md:block">{line.trim()}</span>
          </Fragment>
        ))}
      </>
    )
  }

  const sentences = children.split(/(?<=[.!?])\s+/)
  return (
    <>
      {sentences.map((s, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="md:inline-block md:text-balance">{s}</span>
        </Fragment>
      ))}
    </>
  )
}
