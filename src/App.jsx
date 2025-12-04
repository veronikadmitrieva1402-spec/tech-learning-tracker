import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import Header from './components/Header';
import './styles/App.css';

function App() {
    const [roadmap, setRoadmap] = useState(null);
    const [progress, setProgress] = useState(0);

    // Calculate progress whenever roadmap changes
    useEffect(() => {
        if (roadmap && roadmap.topics) {
            const completed = roadmap.topics.filter(topic => topic.status === 'completed').length;
            const total = roadmap.topics.length;
            setProgress(total > 0 ? Math.round((completed / total) * 100) : 0);
        }
    }, [roadmap]);

    const updateTopic = (topicId, updates) => {
        setRoadmap(prev => ({
            ...prev,
            topics: prev.topics.map(topic =>
                topic.id === topicId ? { ...topic, ...updates } : topic
            )
        }));
    };

    return (
        <div className="App">
            <Header progress={progress} roadmap={roadmap} setRoadmap={setRoadmap} />
            <main>
                <Routes>
                    <Route
                        path="/"
                        element={<HomePage roadmap={roadmap} />}
                    />
                    <Route
                        path="/topic/:topicId"
                        element={
                            <TopicPage
                                roadmap={roadmap}
                                updateTopic={updateTopic}
                            />
                        }
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;