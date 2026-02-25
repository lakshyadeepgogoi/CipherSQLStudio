import { useState } from 'react';
import './SchemaViewer.scss';

function SchemaViewer({ tables }) {
    const [expandedTables, setExpandedTables] = useState({});

    const toggleSampleData = (tableName) => {
        setExpandedTables((prev) => ({
            ...prev,
            [tableName]: !prev[tableName],
        }));
    };

    if (!tables || tables.length === 0) {
        return (
            <div className="schema-viewer" id="schema-viewer">
                <div className="schema-viewer__header">
                    <span className="schema-viewer__title">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <ellipse cx="12" cy="5" rx="9" ry="3" />
                            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                        </svg>
                        Table Schema & Data
                    </span>
                </div>
                <div className="schema-viewer__body">
                    <p style={{ color: '#64748b', textAlign: 'center', padding: '2rem' }}>
                        No table information available
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="schema-viewer" id="schema-viewer">
            <div className="schema-viewer__header">
                <span className="schema-viewer__title">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    </svg>
                    Table Schema & Sample Data
                </span>
            </div>

            <div className="schema-viewer__body">
                {tables.map((table) => (
                    <div className="schema-viewer__table" key={table.tableName}>
                        <div className="schema-viewer__table-name">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <line x1="3" y1="9" x2="21" y2="9" />
                                <line x1="3" y1="15" x2="21" y2="15" />
                            </svg>
                            {table.tableName}
                        </div>

                        <div className="schema-viewer__columns">
                            {table.columns.map((col) => (
                                <div className="schema-viewer__column" key={col.name}>
                                    <span className="schema-viewer__col-name">{col.name}</span>
                                    <span className="schema-viewer__col-info">
                                        <span className="schema-viewer__col-type">{col.type}</span>
                                        {col.constraints && (
                                            <span className="schema-viewer__col-constraint">{col.constraints}</span>
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {table.sampleData && table.sampleData.length > 0 && (
                            <>
                                <button
                                    className={`schema-viewer__sample-toggle ${expandedTables[table.tableName] ? 'schema-viewer__sample-toggle--open' : ''
                                        }`}
                                    onClick={() => toggleSampleData(table.tableName)}
                                    id={`toggle-sample-${table.tableName}`}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                    {expandedTables[table.tableName] ? 'Hide' : 'Show'} Sample Data ({table.sampleData.length} rows)
                                </button>

                                {expandedTables[table.tableName] && (
                                    <div className="schema-viewer__sample-data">
                                        <table className="schema-viewer__data-table">
                                            <thead>
                                                <tr>
                                                    {table.columns.map((col) => (
                                                        <th key={col.name}>{col.name}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {table.sampleData.map((row, rowIdx) => (
                                                    <tr key={rowIdx}>
                                                        {row.map((cell, cellIdx) => (
                                                            <td key={cellIdx}>
                                                                {cell === null ? (
                                                                    <em style={{ color: '#64748b' }}>NULL</em>
                                                                ) : (
                                                                    String(cell)
                                                                )}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SchemaViewer;
