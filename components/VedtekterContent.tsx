type Clause = {
  key: string
  text: string
}

type Section = {
  heading: string
  paragraphs: string[]
  clauses: Clause[]
}

type InlineSubitems = {
  intro: string
  items: string[]
}

function parseInlineSubitems (text: string): InlineSubitems | null {
  const matches = [...text.matchAll(/\(([a-z])\)\s*([^()]+?)(?=\s*\([a-z]\)|$)/g)]

  if (matches.length < 2) {
    return null
  }

  const firstMatchIndex = matches[0]?.index ?? -1

  if (firstMatchIndex <= 0) {
    return null
  }

  return {
    intro: text.slice(0, firstMatchIndex).trim(),
    items: matches.map((match) => match[2].trim()),
  }
}

function parseVedtekter (body?: string): Section[] {
  if (!body) {
    return []
  }

  const lines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  const sections: Section[] = []
  let currentSection: Section | null = null
  let currentClause: Clause | null = null

  const ensureSection = () => {
    if (!currentSection) {
      currentSection = {
        heading: '',
        paragraphs: [],
        clauses: [],
      }
      sections.push(currentSection)
    }

    return currentSection
  }

  const flushClause = () => {
    if (!currentSection || !currentClause) {
      return
    }

    currentSection.clauses.push({
      ...currentClause,
      text: currentClause.text.trim(),
    })
    currentClause = null
  }

  for (const line of lines) {
    if (/^§\d+\s+/.test(line)) {
      flushClause()
      currentSection = {
        heading: line,
        paragraphs: [],
        clauses: [],
      }
      sections.push(currentSection)
      continue
    }

    const clauseMatch = line.match(/^([a-z])\.\s+(.*)$/)

    if (clauseMatch) {
      flushClause()
      ensureSection()
      currentClause = {
        key: clauseMatch[1],
        text: clauseMatch[2],
      }
      continue
    }

    if (currentClause) {
      currentClause.text = `${currentClause.text} ${line}`.trim()
      continue
    }

    ensureSection().paragraphs.push(line)
  }

  flushClause()

  return sections
}

export default function VedtekterContent ({ body }: { body?: string }) {
  const sections = parseVedtekter(body)

  if (sections.length === 0) {
    return <p className="leading-relaxed text-black/70">Ingen vedtekter publisert ennå.</p>
  }

  return (
    <div className="space-y-8">
      {sections.map((section, sectionIndex) => (
        <section
          key={`${section.heading || 'section'}-${sectionIndex}`}
          className="space-y-5 border-t border-black/10 pt-6 first:border-t-0 first:pt-0"
        >
          {section.heading ? (
            <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
          ) : null}

          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={`${sectionIndex}-p-${paragraphIndex}`} className="max-w-4xl leading-8 text-pretty">
              {paragraph}
            </p>
          ))}

          {section.clauses.length > 0 ? (
            <ol className="space-y-4">
              {section.clauses.map((clause) => {
                const subitems = parseInlineSubitems(clause.text)

                return (
                  <li key={`${sectionIndex}-${clause.key}`} className="grid grid-cols-[2rem_1fr] gap-3 max-w-4xl">
                    <span className="pt-0.5 text-sm font-semibold uppercase tracking-[0.2em] text-black/45">
                      {clause.key}.
                    </span>

                    <div className="space-y-3">
                      {subitems ? (
                        <>
                          <p className="leading-8 text-pretty">{subitems.intro}</p>
                          <ol className="space-y-2 pl-6 list-[lower-alpha]">
                            {subitems.items.map((item, itemIndex) => (
                              <li key={`${sectionIndex}-${clause.key}-sub-${itemIndex}`} className="leading-8 text-pretty pl-1">
                                {item}
                              </li>
                            ))}
                          </ol>
                        </>
                      ) : (
                        <p className="leading-8 text-pretty">{clause.text}</p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          ) : null}
        </section>
      ))}
    </div>
  )
}
