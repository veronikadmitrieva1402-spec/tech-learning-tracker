import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TopicDetail = ({ topic, updateTopic }) => {
    const navigate = useNavigate();
    const [note, setNote] = useState(topic.userNote || '');
    const [dueDate, setDueDate] = useState(topic.dueDate || '');
    const [isEditing, setIsEditing] = useState(false);

    const handleSave = () => {
        updateTopic(topic.id, {
            userNote: note,
            dueDate: dueDate
        });
        setIsEditing(false);
    };

    const handleStatusChange = (newStatus) => {
        updateTopic(topic.id, { status: newStatus });
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'completed': return 'ЗАВЕРШЕНО';
            case 'in-progress': return 'В ПРОЦЕССЕ';
            default: return 'НЕ НАЧАТО';
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '2rem', background: 'white', borderRadius: '12px' }}>
            <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#61dafb', cursor: 'pointer', marginBottom: '1rem' }}>
                ← Назад к дорожной карте
            </button>

            <h1>{topic.title}</h1>
            <p style={{ color: '#666', margin: '1rem 0' }}>{topic.description}</p>

            {topic.links && topic.links.length > 0 && (
                <div style={{ margin: '1rem 0' }}>
                    <h3>Полезные ссылки:</h3>
                    <ul>
                        {topic.links.map((link, index) => (
                            <li key={index}><a href={link} target="_blank" rel="noopener noreferrer">{link}</a></li>
                        ))}
                    </ul>
                </div>
            )}

            <div style={{ margin: '1.5rem 0' }}>
                <h3>Статус:</h3>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                    {['not-started', 'in-progress', 'completed'].map(status => (
                        <button
                            key={status}
                            onClick={() => handleStatusChange(status)}
                            style={{
                                padding: '0.5rem 1rem',
                                background: topic.status === status ? '#61dafb' : '#e0e0e0',
                                color: topic.status === status ? '#282c34' : '#333',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            {getStatusText(status)}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ margin: '1.5rem 0' }}>
                <h3>Срок выполнения:</h3>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    style={{ padding: '0.5rem', marginTop: '0.5rem' }}
                />
            </div>

            <div style={{ margin: '1.5rem 0' }}>
                <h3>Личные заметки:</h3>
                {isEditing ? (
                    <>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            rows="6"
                            style={{ width: '100%', margin: '1rem 0', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px' }}
                            placeholder="Добавьте свои заметки..."
                        />
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={handleSave} style={{ padding: '0.5rem 1rem', background: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Сохранить
                            </button>
                            <button onClick={() => setIsEditing(false)} style={{ padding: '0.5rem 1rem', background: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Отмена
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <div style={{ padding: '1rem', background: '#f9f9f9', borderRadius: '8px', margin: '1rem 0', minHeight: '100px' }}>
                            {note || 'Заметок пока нет. Нажмите "Редактировать заметку" чтобы добавить.'}
                        </div>
                        <button onClick={() => setIsEditing(true)} style={{ padding: '0.5rem 1rem', background: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            {note ? 'Редактировать заметку' : 'Добавить заметку'}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default TopicDetail;