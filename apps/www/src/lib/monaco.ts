// Monaco bundled locally (no CDN): register the web workers Vite builds from the package and
// hand the instance to @monaco-editor/react. Imported once by the code viewer.
// Paths follow monaco-editor >= 0.56's export map ("monaco-editor/*" -> "esm/vs/*").
import * as monaco from 'monaco-editor'
import editorWorker from 'monaco-editor/editor/editor.worker?worker'
import jsonWorker from 'monaco-editor/language/json/json.worker?worker'
import tsWorker from 'monaco-editor/language/typescript/ts.worker?worker'
import { loader } from '@monaco-editor/react'

window.MonacoEnvironment = {
  getWorker(_workerId, label) {
    if (label === 'json') return new jsonWorker()
    if (label === 'typescript' || label === 'javascript') return new tsWorker()
    return new editorWorker()
  },
}

// Read-only snippets: highlight, but never report errors for code taken out of context.
monaco.typescript.typescriptDefaults.setDiagnosticsOptions({
  noSemanticValidation: true,
  noSyntaxValidation: true,
})
monaco.typescript.typescriptDefaults.setCompilerOptions({
  jsx: monaco.typescript.JsxEmit.ReactJSX,
  target: monaco.typescript.ScriptTarget.ESNext,
  allowNonTsExtensions: true,
})

loader.config({ monaco })

export { monaco }
