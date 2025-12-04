import React from 'react';
import RoadmapGrid from '../components/RoadmapGrid';
import FileUploader from '../components/FileUploader';

const HomePage = ({ roadmap, setRoadmap }) => {
    if (!roadmap) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <h2>Добро пожаловать в Трекер изучения технологий!</h2>
                <p>Загрузите дорожную карту в формате JSON для начала работы</p>
                <div style={{ marginTop: '2rem' }}>
                    <FileUploader setRoadmap={setRoadmap} />
                </div>
                <p style={{ marginTop: '1rem', color: '#666' }}>
                    Используйте файл sample-roadmap.json из папки public для тестирования
                </p>
            </div>
        );
    }

    return (
        <div>
            <h1>{roadmap.title}</h1>
            <p style={{ color: '#666', marginBottom: '2rem' }}>{roadmap.description}</p>
            <RoadmapGrid topics={roadmap.topics} />
        </div>
    );
};

export default HomePage;