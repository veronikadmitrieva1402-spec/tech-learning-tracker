import React from 'react';
import TopicCard from './TopicCard';

const RoadmapGrid = ({ topics }) => {
    const getStatusCounts = () => {
        const counts = { 'not-started': 0, 'in-progress': 0, 'completed': 0 };
        topics.forEach(topic => {
            counts[topic.status] = (counts[topic.status] || 0) + 1;
        });
        return counts;
    };

    const statusCounts = getStatusCounts();

    return (
        <div>
            <div style={{
                display: 'flex',
                gap: '2rem',
                marginBottom: '2rem',
                padding: '1rem',
                background: 'white',
                borderRadius: '8px'
            }}>
                <div>
                    <div style={{ color: '#9e9e9e' }}>Не начато</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{statusCounts['not-started']}</div>
                </div>
                <div>
                    <div style={{ color: '#ff9800' }}>В процессе</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{statusCounts['in-progress']}</div>
                </div>
                <div>
                    <div style={{ color: '#4caf50' }}>Завершено</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{statusCounts.completed}</div>
                </div>
            </div>

            <div className="topic-grid">
                {topics.map(topic => (
                    <TopicCard key={topic.id} topic={topic} />
                ))}
            </div>
        </div>
    );
};

export default RoadmapGrid;