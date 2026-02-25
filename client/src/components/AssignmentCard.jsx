import { useNavigate } from 'react-router-dom';
import './AssignmentCard.scss';

function AssignmentCard({ assignment }) {
    const navigate = useNavigate();
    const { _id, title, description, difficulty, category } = assignment;

    const difficultyClass = difficulty.toLowerCase();

    return (
        <article
            className="assignment-card"
            id={`assignment-card-${_id}`}
            onClick={() => navigate(`/assignment/${_id}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate(`/assignment/${_id}`)}
        >
            <div className="assignment-card__header">
                <span className={`assignment-card__difficulty assignment-card__difficulty--${difficultyClass}`}>
                    {difficulty}
                </span>
                <span className="assignment-card__category">{category}</span>
            </div>

            <h3 className="assignment-card__title">{title}</h3>
            <p className="assignment-card__description">{description}</p>

            <div className="assignment-card__footer">
                <button className="assignment-card__start-btn" id={`start-btn-${_id}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Attempt
                </button>
                <span className="assignment-card__meta">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                    </svg>
                    SQL Practice
                </span>
            </div>
        </article>
    );
}

export default AssignmentCard;
