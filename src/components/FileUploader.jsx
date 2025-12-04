import React, { useState } from 'react';

const FileUploader = ({ setRoadmap }) => {
    const [error, setError] = useState('');

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = JSON.parse(e.target.result);

                if (!content.title || !content.topics) {
                    throw new Error('Неверный формат дорожной карты');
                }

                const initializedTopics = content.topics.map(topic => ({
                    ...topic,
                    status: topic.status || 'not-started',
                    userNote: topic.userNote || '',
                    dueDate: topic.dueDate || ''
                }));

                setRoadmap({
                    ...content,
                    topics: initializedTopics
                });
                setError('');
            } catch (err) {
                setError('Неверный JSON файл. Загрузите правильную дорожную карту.');
            }
        };
        reader.readAsText(file);
    };

    return (
        <div>
            <input type="file" accept=".json" onChange={handleFileUpload} id="file-upload" style={{ display: 'none' }} />
            <label htmlFor="file-upload" style={{ padding: '0.5rem 1rem', background: '#4caf50', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>
                Загрузить дорожную карту
            </label>
            {error && <div style={{ color: 'red', marginTop: '0.5rem' }}>{error}</div>}
        </div>
    );
};

export default FileUploader;