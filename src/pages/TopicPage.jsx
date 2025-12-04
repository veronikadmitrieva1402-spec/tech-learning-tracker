import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import TopicDetail from '../components/TopicDetail';

const TopicPage = ({ roadmap, updateTopic }) => {
    const { topicId } = useParams();

    if (!roadmap) {
        return <Navigate to="/" />;
    }

    const topic = roadmap.topics.find(t => t.id === topicId);

    if (!topic) {
        return (
            <div className="error-message">
                Topic not found. <a href="/">Return to roadmap</a>
            </div>
        );
    }

    return <TopicDetail topic={topic} updateTopic={updateTopic} />;
};

export default TopicPage;