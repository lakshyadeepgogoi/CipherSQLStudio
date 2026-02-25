import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchAssignmentById, executeQuery as executeQueryApi } from '../services/api';
import SqlEditor from '../components/SqlEditor';
import ResultsPanel from '../components/ResultsPanel';
import SchemaViewer from '../components/SchemaViewer';
import HintPanel from '../components/HintPanel';
import './AttemptPage.scss';

function AttemptPage() {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Editor state
    const [query, setQuery] = useState('-- Write your SQL query here\nSELECT ');
    const [isExecuting, setIsExecuting] = useState(false);
    const [result, setResult] = useState(null);
    const [queryError, setQueryError] = useState(null);

    // Mobile tab state
    const [activeTab, setActiveTab] = useState('editor');

    useEffect(() => {
        loadAssignment();
    }, [id]);

    const loadAssignment = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetchAssignmentById(id);
            if (response.success) {
                setAssignment(response.data);
            } else {
                setError('Assignment not found');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load assignment');
        } finally {
            setIsLoading(false);
        }
    };

    const handleRunQuery = async () => {
        if (!query.trim() || isExecuting) return;

        setIsExecuting(true);
        setQueryError(null);
        setResult(null);

        try {
            const response = await executeQueryApi(query, id);
            if (response.success) {
                setResult(response.data);
                // Switch to results tab on mobile
                setActiveTab('results');
            }
        } catch (err) {
            const errMsg = err.response?.data?.message || 'Query execution failed';
            setQueryError(errMsg);
            setActiveTab('results');
        } finally {
            setIsExecuting(false);
        }
    };

    if (isLoading) {
        return (
            <main className="attempt-page">
                <div className="attempt-page__loading">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                    <p>Loading assignment...</p>
                </div>
            </main>
        );
    }

    if (error || !assignment) {
        return (
            <main className="attempt-page">
                <div className="attempt-page__error">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="15" y1="9" x2="9" y2="15" />
                        <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                    <h2>Assignment Not Found</h2>
                    <p>{error || 'The assignment you\'re looking for doesn\'t exist.'}</p>
                    <Link to="/">← Back to Assignments</Link>
                </div>
            </main>
        );
    }

    const difficultyClass = assignment.difficulty.toLowerCase();

    return (
        <main className="attempt-page" id="attempt-page">
            {/* Top Bar */}
            <div className="attempt-page__topbar">
                <div className="attempt-page__breadcrumbs">
                    <Link to="/">Assignments</Link>
                    <span>›</span>
                    <span>{assignment.title}</span>
                </div>
                <span className={`attempt-page__difficulty-badge attempt-page__difficulty-badge--${difficultyClass}`}>
                    {assignment.difficulty}
                </span>
            </div>

            {/* Mobile Tab Navigation */}
            <div className="attempt-page__panel-tabs">
                <button
                    className={`attempt-page__panel-tab ${activeTab === 'question' ? 'attempt-page__panel-tab--active' : ''}`}
                    onClick={() => setActiveTab('question')}
                >
                    📋 Question
                </button>
                <button
                    className={`attempt-page__panel-tab ${activeTab === 'schema' ? 'attempt-page__panel-tab--active' : ''}`}
                    onClick={() => setActiveTab('schema')}
                >
                    🗄️ Schema
                </button>
                <button
                    className={`attempt-page__panel-tab ${activeTab === 'editor' ? 'attempt-page__panel-tab--active' : ''}`}
                    onClick={() => setActiveTab('editor')}
                >
                    ✏️ Editor
                </button>
                <button
                    className={`attempt-page__panel-tab ${activeTab === 'results' ? 'attempt-page__panel-tab--active' : ''}`}
                    onClick={() => setActiveTab('results')}
                >
                    📊 Results
                </button>
                <button
                    className={`attempt-page__panel-tab ${activeTab === 'hints' ? 'attempt-page__panel-tab--active' : ''}`}
                    onClick={() => setActiveTab('hints')}
                >
                    💡 Hints
                </button>
            </div>

            {/* Workspace */}
            <div className="attempt-page__workspace">
                {/* Left Panel - Question + Schema + Hints (desktop always visible, mobile tab-based) */}
                <div
                    className="attempt-page__left-panel"
                    style={{
                        display:
                            typeof window !== 'undefined' && window.innerWidth < 1024
                                ? ['question', 'schema', 'hints'].includes(activeTab)
                                    ? 'flex'
                                    : 'none'
                                : 'flex',
                    }}
                >
                    {/* Question Section */}
                    {(activeTab === 'question' || typeof window === 'undefined' || window.innerWidth >= 1024) && (
                        <div className="attempt-page__question-section">
                            <div className="attempt-page__question-label">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                    <line x1="16" y1="13" x2="8" y2="13" />
                                    <line x1="16" y1="17" x2="8" y2="17" />
                                </svg>
                                Assignment Question
                            </div>
                            <h2 className="attempt-page__question-title">{assignment.title}</h2>
                            <p className="attempt-page__question-text">{assignment.question}</p>
                        </div>
                    )}

                    {/* Schema Section */}
                    {(activeTab === 'schema' || typeof window === 'undefined' || window.innerWidth >= 1024) && (
                        <div className="attempt-page__schema-section">
                            <SchemaViewer tables={assignment.tables} />
                        </div>
                    )}

                    {/* Hint Section */}
                    {(activeTab === 'hints' || typeof window === 'undefined' || window.innerWidth >= 1024) && (
                        <div className="attempt-page__hint-section">
                            <HintPanel
                                question={assignment.question}
                                tables={assignment.tables}
                                userQuery={query}
                                errorMessage={queryError}
                            />
                        </div>
                    )}
                </div>

                {/* Right Panel - Editor + Results */}
                <div
                    className="attempt-page__right-panel"
                    style={{
                        display:
                            typeof window !== 'undefined' && window.innerWidth < 1024
                                ? ['editor', 'results'].includes(activeTab)
                                    ? 'flex'
                                    : 'none'
                                : 'flex',
                    }}
                >
                    {(activeTab === 'editor' || typeof window === 'undefined' || window.innerWidth >= 1024) && (
                        <div className="attempt-page__editor-section">
                            <SqlEditor
                                value={query}
                                onChange={setQuery}
                                onRun={handleRunQuery}
                                isRunning={isExecuting}
                            />
                        </div>
                    )}

                    {(activeTab === 'results' || activeTab === 'editor' || typeof window === 'undefined' || window.innerWidth >= 1024) && (
                        <div className="attempt-page__results-section">
                            <ResultsPanel result={result} error={queryError} isLoading={isExecuting} />
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}

export default AttemptPage;
