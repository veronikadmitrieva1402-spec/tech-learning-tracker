import React from 'react';

const ProgressBar = ({ progress }) => {
    return (
        <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
            <div style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Progress: {progress}%
            </div>
        </div>
    );
};

export default ProgressBar;