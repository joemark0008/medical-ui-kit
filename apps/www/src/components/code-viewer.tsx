import Editor from '@monaco-editor/react'
import '@/lib/monaco'
import { useThemePreference } from '@/hooks/use-theme-preference'

const languages: Record<string, string> = {
  tsx: 'typescript',
  ts: 'typescript',
  jsx: 'javascript',
  js: 'javascript',
  sh: 'shell',
  bash: 'shell',
  json: 'json',
  css: 'css',
  html: 'html',
}

const LINE_HEIGHT = 20
const PADDING = 16
const MAX_HEIGHT = 512

export interface CodeViewerProps {
  code: string
  language?: string
}

/** Read-only Monaco editor sized to its content (capped, then it scrolls). */
export function CodeViewer({ code, language = 'plaintext' }: CodeViewerProps) {
  const lines = code.split('\n').length
  const height = Math.min(lines * LINE_HEIGHT + PADDING, MAX_HEIGHT)
  const { resolved } = useThemePreference()

  return (
    <Editor
      height={height}
      language={languages[language] ?? language}
      value={code}
      theme={resolved === 'dark' ? 'vs-dark' : 'vs'}
      loading={null}
      options={{
        readOnly: true,
        domReadOnly: true,
        minimap: { enabled: false },
        lineNumbers: lines > 5 ? 'on' : 'off',
        lineHeight: LINE_HEIGHT,
        fontSize: 13,
        padding: { top: PADDING / 2, bottom: PADDING / 2 },
        scrollBeyondLastLine: false,
        renderLineHighlight: 'none',
        overviewRulerLanes: 0,
        hideCursorInOverviewRuler: true,
        folding: false,
        glyphMargin: false,
        lineDecorationsWidth: 8,
        wordWrap: 'on',
        contextmenu: false,
        scrollbar: { alwaysConsumeMouseWheel: false, vertical: 'auto', horizontal: 'auto' },
        automaticLayout: true,
      }}
    />
  )
}
