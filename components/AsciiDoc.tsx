'use client'

import { useEffect, useState } from 'react'
import Asciidoctor from 'asciidoctor'

const asciidoctor = Asciidoctor()

interface AsciiDocProps {
  content: string
  className?: string
}

export function AsciiDoc({ content, className = '' }: AsciiDocProps) {
  const [html, setHtml] = useState('')

  useEffect(() => {
    const doc = asciidoctor.convert(content, {
      standalone: false,
      safe: 'safe',
      attributes: {
        showtitle: true,
        icons: 'font',
        'source-highlighter': 'highlight.js'
      }
    })
    setHtml(doc as string)
  }, [content])

  return (
    <div
      className={`asciidoc-content prose dark:prose-invert max-w-none ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
