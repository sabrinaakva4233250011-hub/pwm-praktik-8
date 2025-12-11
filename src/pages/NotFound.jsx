import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="page not-found-page">
            <div className="not-found-content">
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>The page you're looking for doesn't exist or has been moved.</p>
                <div className="action-buttons">
                    <Link to="/" className="btn btn-primary">
                        Go to Home
                    </Link>
                    <button onClick={() => window.history.back()} className="btn btn-secondary">
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;