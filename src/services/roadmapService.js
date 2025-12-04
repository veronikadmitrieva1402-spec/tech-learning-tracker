@'
export const loadRoadmapFromFile = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = JSON.parse(e.target.result);
                if (!content.title || !Array.isArray(content.topics)) {
                    reject(new Error('Invalid roadmap format'));
                    return;
                }
                resolve(content);
            } catch (error) {
                reject(new Error('Failed to parse JSON'));
            }
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsText(file);
    });
};

export const exportRoadmap = (roadmap) => {
    const dataStr = JSON.stringify(roadmap, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    return URL.createObjectURL(dataBlob);
};
'@ | Out-File -FilePath src\services\roadmapService.js -Encoding UTF8'