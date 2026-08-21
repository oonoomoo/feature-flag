import Editor from '@monaco-editor/react'
import { buildPreview } from './utils/preview-panel.utils'
import type { PreviewPanelValues } from './utils/preview-panel.utils'

type PreviewPanelProps = {
  values: PreviewPanelValues[]
}

export function PreviewPanel({ values }: PreviewPanelProps) {
  const preview = buildPreview(values)

  return (
    <aside className="rounded-lg bg-neutral-900 text-neutral-200">
      <div className="h-200 overflow-hidden rounded bg-neutral-800">
        <Editor
          height="100%"
          defaultLanguage="json"
          theme="vs-dark"
          value={JSON.stringify(preview, null, 2)}
          options={{
            readOnly: true,
            automaticLayout: true,
            minimap: { enabled: false },
            folding: true,
            formatOnPaste: true,
            formatOnType: true,
            scrollBeyondLastLine: false,
            fontSize: 14,
            padding: { top: 16, bottom: 16 },
          }}
        />
      </div>
    </aside>
  )
}
