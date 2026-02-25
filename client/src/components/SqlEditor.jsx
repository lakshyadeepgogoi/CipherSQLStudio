import { useRef } from 'react';
import Editor from '@monaco-editor/react';
import './SqlEditor.scss';

function SqlEditor({ value, onChange, onRun, isRunning }) {
    const editorRef = useRef(null);

    const handleEditorMount = (editor, monaco) => {
        editorRef.current = editor;


        editor.addAction({
            id: 'run-query',
            label: 'Run Query',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
            run: () => {
                if (onRun) onRun();
            },
        });


        monaco.editor.defineTheme('cipherDark', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'keyword', foreground: '06d6a0', fontStyle: 'bold' },
                { token: 'string', foreground: 'f59e0b' },
                { token: 'number', foreground: '3b82f6' },
                { token: 'comment', foreground: '64748b' },
                { token: 'operator', foreground: '7c3aed' },
                { token: 'predefined', foreground: 'ec4899' },
            ],
            colors: {
                'editor.background': '#111827',
                'editor.foreground': '#f1f5f9',
                'editor.lineHighlightBackground': '#1a223680',
                'editorCursor.foreground': '#06d6a0',
                'editor.selectionBackground': '#06d6a030',
                'editorLineNumber.foreground': '#475569',
                'editorLineNumber.activeForeground': '#06d6a0',
                'editorIndentGuide.activeBackground': '#334155',
                'editor.selectionHighlightBackground': '#06d6a015',
            },
        });

        monaco.editor.setTheme('cipherDark');
        editor.focus();
    };

    const handleClear = () => {
        onChange('');
        if (editorRef.current) {
            editorRef.current.focus();
        }
    };

    return (
        <div className="sql-editor" id="sql-editor-panel">
            <div className="sql-editor__header">
                <span className="sql-editor__title">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                    </svg>
                    SQL Editor
                </span>

                <div className="sql-editor__actions">
                    <button
                        className="sql-editor__clear-btn"
                        onClick={handleClear}
                        disabled={isRunning}
                        id="clear-query-btn"
                    >
                        Clear
                    </button>
                    <button
                        className={`sql-editor__run-btn ${isRunning ? 'sql-editor__run-btn--loading' : ''}`}
                        onClick={onRun}
                        disabled={isRunning || !value.trim()}
                        id="run-query-btn"
                    >
                        {isRunning ? (
                            <>
                                <svg className="sql-editor__run-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                                </svg>
                                Running...
                            </>
                        ) : (
                            <>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                                Run Query
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="sql-editor__editor-container">
                <Editor
                    height="100%"
                    defaultLanguage="sql"
                    value={value}
                    onChange={(val) => onChange(val || '')}
                    onMount={handleEditorMount}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        roundedSelection: true,
                        scrollBeyondLastLine: false,
                        wordWrap: 'on',
                        automaticLayout: true,
                        tabSize: 2,
                        suggestOnTriggerCharacters: true,
                        quickSuggestions: true,
                        padding: { top: 12 },
                        renderLineHighlight: 'line',
                        cursorBlinking: 'smooth',
                        cursorSmoothCaretAnimation: 'on',
                        smoothScrolling: true,
                        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                        fontLigatures: true,
                    }}
                    loading={
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
                            Loading editor...
                        </div>
                    }
                />
            </div>

            <div className="sql-editor__shortcut-hint">
                Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to run query
            </div>
        </div>
    );
}

export default SqlEditor;
