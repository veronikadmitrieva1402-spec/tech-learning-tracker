import React from 'react';
import FileUploader from './FileUploader';

const Header = ({ progress, roadmap, setRoadmap }) => {
    const handleExport = () => {
        if (!roadmap) return;

        const dataStr = JSON.stringify(roadmap, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `дорожная-карта-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <header>
            <h1>Трекер изучения технологий</h1>
            <div className="header-controls">
                {roadmap && (
                    <>
                        <div className="progress-container">
                            <div>Прогресс: {progress}%</div>
                            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                        </div>
                        <button onClick={handleExport}>Экспорт</button>
                    </>
                )}
                <FileUploader setRoadmap={setRoadmap} />
            </div>
        </header>
    );
};

export default Header;