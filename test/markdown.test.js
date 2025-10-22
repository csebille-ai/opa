import { describe, it, expect } from 'vitest'
import { parseMarkdownFile } from '../src/utils/markdown.js'
import path from 'path'

describe('parseMarkdownFile', () => {
  it('parses frontmatter and renders HTML', async () => {
    const file = path.resolve(process.cwd(), 'src/content/articles/2025-10-22-exemple.md')
    const result = await parseMarkdownFile(file)
    expect(result.frontmatter.title).toBe('Exemple d\'article')
    expect(result.frontmatter.date).toBeTruthy()
    expect(result.html).toContain('<p>Ceci est un article d\'exemple.')
  })
})
