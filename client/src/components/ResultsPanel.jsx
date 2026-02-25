import './ResultsPanel.scss';

function ResultsPanel({ result, error, isLoading }) {
    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="results-panel__empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ animation: 'spin 1s linear infinite' }}>
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                    <p>Executing query...</p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="results-panel__error">
                    <div className="results-panel__error-header">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="15" y1="9" x2="9" y2="15" />
                            <line x1="9" y1="9" x2="15" y2="15" />
                        </svg>
                        Query Error
                    </div>
                    <pre className="results-panel__error-message">{error}</pre>
                </div>
            );
        }

        if (!result) {
            return (
                <div className="results-panel__empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <line x1="3" y1="9" x2="21" y2="9" />
                        <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                    <p>Run a query to see results here</p>
                </div>
            );
        }

        if (result.rows.length === 0) {
            return (
                <div className="results-panel__empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <p>Query executed successfully but returned no rows</p>
                </div>
            );
        }

        return (
            <div className="results-panel__table-wrapper">
                <table className="results-panel__table" id="results-table">
                    <thead>
                        <tr>
                            {result.columns.map((col, idx) => (
                                <th key={idx}>{col}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {result.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                                {result.columns.map((col, colIdx) => (
                                    <td key={colIdx}>
                                        {row[col] === null || row[col] === undefined ? (
                                            <span className="results-panel__null">NULL</span>
                                        ) : (
                                            String(row[col])
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="results-panel" id="results-panel">
            <div className="results-panel__header">
                <span className="results-panel__title">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <line x1="3" y1="9" x2="21" y2="9" />
                        <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                    Results
                </span>

                {result && !error && (
                    <div className="results-panel__meta">
                        <span className="results-panel__stat results-panel__stat--success">
                            {result.rowCount} row{result.rowCount !== 1 ? 's' : ''}
                        </span>
                        <span className="results-panel__stat results-panel__stat--time">
                            {result.executionTimeMs}ms
                        </span>
                    </div>
                )}
            </div>

            <div className="results-panel__body">
                {renderContent()}
            </div>
        </div>
    );
}

export default ResultsPanel;
