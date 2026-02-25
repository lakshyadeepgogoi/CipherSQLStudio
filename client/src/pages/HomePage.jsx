import { useState, useEffect } from 'react';
import { fetchAssignments } from '../services/api';
import AssignmentCard from '../components/AssignmentCard';
import './HomePage.scss';

function HomePage() {
    const [assignments, setAssignments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');

    useEffect(() => {
        loadAssignments();
    }, []);

    const loadAssignments = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetchAssignments();
            if (response.success) {
                setAssignments(response.data);
            } else {
                setError('Failed to load assignments');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to connect to server. Please ensure the backend is running.');
        } finally {
            setIsLoading(false);
        }
    };

    const filters = ['All', 'Easy', 'Medium', 'Hard'];

    const filteredAssignments =
        activeFilter === 'All'
            ? assignments
            : assignments.filter((a) => a.difficulty === activeFilter);

    const statCounts = {
        total: assignments.length,
        easy: assignments.filter((a) => a.difficulty === 'Easy').length,
        medium: assignments.filter((a) => a.difficulty === 'Medium').length,
        hard: assignments.filter((a) => a.difficulty === 'Hard').length,
    };

    return (
        <main className="home-page" id="home-page">
            {/* Hero Section */}
            <section className="home-page__hero">
                <div className="home-page__hero-badge">
                    <span>🔐</span> SQL Learning Platform
                </div>

                <h1 className="home-page__hero-title">
                    Master SQL with{' '}
                    <span className="home-page__hero-gradient">CipherSQLStudio</span>
                </h1>

                <p className="home-page__hero-subtitle">
                    Practice SQL queries against real databases with intelligent hints, an interactive editor, and instant feedback.
                    Select an assignment below to start practicing.
                </p>

                {!isLoading && !error && (
                    <div className="home-page__stats">
                        <div className="home-page__stat">
                            <div className="home-page__stat-value">{statCounts.total}</div>
                            <div className="home-page__stat-label">Assignments</div>
                        </div>
                        <div className="home-page__stat">
                            <div className="home-page__stat-value">{statCounts.easy}</div>
                            <div className="home-page__stat-label">Easy</div>
                        </div>
                        <div className="home-page__stat">
                            <div className="home-page__stat-value">{statCounts.medium}</div>
                            <div className="home-page__stat-label">Medium</div>
                        </div>
                        <div className="home-page__stat">
                            <div className="home-page__stat-value">{statCounts.hard}</div>
                            <div className="home-page__stat-label">Hard</div>
                        </div>
                    </div>
                )}
            </section>

            {/* Content */}
            <section className="home-page__content">
                <div className="home-page__section-header">
                    <h2 className="home-page__section-title">
                        {activeFilter === 'All' ? 'All Assignments' : `${activeFilter} Assignments`}
                    </h2>
                    <div className="home-page__filters">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                className={`home-page__filter-btn ${activeFilter === filter ? 'home-page__filter-btn--active' : ''}`}
                                onClick={() => setActiveFilter(filter)}
                                id={`filter-btn-${filter.toLowerCase()}`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {isLoading && (
                    <div className="home-page__loading">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        <p>Loading assignments...</p>
                    </div>
                )}

                {error && (
                    <div className="home-page__error">
                        <p>{error}</p>
                        <button onClick={loadAssignments}>Retry</button>
                    </div>
                )}

                {!isLoading && !error && filteredAssignments.length === 0 && (
                    <div className="home-page__empty">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <p>No assignments found{activeFilter !== 'All' ? ` for "${activeFilter}" difficulty` : ''}</p>
                    </div>
                )}

                {!isLoading && !error && filteredAssignments.length > 0 && (
                    <div className="home-page__grid">
                        {filteredAssignments.map((assignment) => (
                            <AssignmentCard key={assignment._id} assignment={assignment} />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default HomePage;
