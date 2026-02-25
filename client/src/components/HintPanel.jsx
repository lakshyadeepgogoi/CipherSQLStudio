import { useState } from 'react';
import { fetchHint } from '../services/api';
import './HintPanel.scss';

function HintPanel({ question, tables, userQuery, errorMessage }) {
    const [hint, setHint] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGetHint = async () => {
        setIsLoading(true);
        setError(null);

        try {

            const tableSchemas = tables
                .map(
                    (t) =>
                        `Table: ${t.tableName}\nColumns: ${t.columns
                            .map((c) => `${c.name} (${c.type}${c.constraints ? ', ' + c.constraints : ''})`)
                            .join(', ')}`
                )
                .join('\n\n');

            const response = await fetchHint({
                question,
                tableSchemas,
                userQuery: userQuery || null,
                errorMessage: errorMessage || null,
            });

            if (response.success) {
                setHint(response.data.hint);
            } else {
                setError(response.message || 'Failed to get hint');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to connect to hint service');
        } finally {
            setIsLoading(false);
        }
    };


    const renderHintText = (text) => {
        if (!text) return null;

        const lines = text.split('\n');
        return lines.map((line, idx) => {

            let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

            processed = processed.replace(/`(.*?)`/g, '<code>$1</code>');

            if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
                return (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: processed.replace(/^[\s]*[-*]\s/, '') }} />
                );
            }

            if (line.trim() === '') return <br key={idx} />;

            return <p key={idx} dangerouslySetInnerHTML={{ __html: processed }} />;
        });
    };

    return (
        <div className="hint-panel" id="hint-panel">
            <div className="hint-panel__header">
                <span className="hint-panel__title">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                    AI Hint Assistant
                </span>

                <button
                    className={`hint-panel__get-btn ${isLoading ? 'hint-panel__get-btn--loading' : ''}`}
                    onClick={handleGetHint}
                    disabled={isLoading}
                    id="get-hint-btn"
                >
                    {isLoading ? (
                        <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                            </svg>
                            Thinking...
                        </>
                    ) : (
                        <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
                                <line x1="9" y1="21" x2="15" y2="21" />
                            </svg>
                            Get Hint
                        </>
                    )}
                </button>
            </div>

            <div className="hint-panel__body">
                {isLoading && (
                    <div className="hint-panel__loading">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        Generating hint...
                    </div>
                )}

                {error && !isLoading && (
                    <div className="hint-panel__error">{error}</div>
                )}

                {hint && !isLoading && (
                    <>
                        <div className="hint-panel__content">{renderHintText(hint)}</div>
                        <div className="hint-panel__disclaimer">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="16" x2="12" y2="12" />
                                <line x1="12" y1="8" x2="12.01" y2="8" />
                            </svg>
                            This is a hint to guide your thinking, not the complete solution.
                        </div>
                    </>
                )}

                {!hint && !isLoading && !error && (
                    <div className="hint-panel__empty">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
                            <line x1="9" y1="21" x2="15" y2="21" />
                        </svg>
                        Click "Get Hint" for guidance on solving this assignment
                    </div>
                )}
            </div>
        </div>
    );
}

export default HintPanel;
