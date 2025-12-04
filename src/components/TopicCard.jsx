import React from 'react';
import { useNavigate } from 'react-router-dom';

const TopicCard = ({ topic }) => {
    const navigate = useNavigate();

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return '#4caf50';
            case 'in-progress': return '#ff9800';
            default: return '#9e9e9e';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'completed': return 'Завершено';
            case 'in-progress': return 'В процессе';
            default: return 'Не начато';
        }
    };

    return (
        <div
            className={`topic-card status-${topic.status}`}
            onClick={() => navigate(`/topic/${topic.id}`)}
            style={{ cursor: 'pointer' }}
        >
            <h3>{topic.title}</h3>
            <p style={{ color: '#666', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                {topic.description.substring(0, 100)}...
            </p>
            <div style={{
                display: 'inline-block',
                padding: '0.25rem 0.75rem',
                backgroundColor: getStatusColor(topic.status) + '20',
                color: getStatusColor(topic.status),
                borderRadius: '20px',
                fontSize: '0.8rem'
            }}>
                {getStatusText(topic.status)}
            </div>
            {topic.dueDate && (
                <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
                    Срок: {new Date(topic.dueDate).toLocaleDateString('ru-RU')}
                </div>
            )}
        </div>
    );
};

export default TopicCard;