import React from 'react';

function WorkoutList({ workouts, onDelete }) {
    function getTimeAgo(date) {
        const diff = Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60));
        if (diff < 1) return 'about an hour ago';
        if (diff < 24) return `about ${diff} hours ago`;
        return `about ${Math.floor(diff / 24)} days ago`;
    }

    if (workouts.length === 0) {
        return <div style={{ background: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>No workouts yet. Add your first workout!</div>;
    }

    return (
        <div>
            {workouts.map(w => (
                <div key={w._id} style={{ background: 'white', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
                    <h3>{w.title}</h3>
                    <p>Load: {w.load} kgs</p>
                    <p>Reps: {w.reps}</p>
                    <small>{getTimeAgo(w.createdAt)}</small>
                    <button onClick={() => onDelete(w._id)} style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', marginTop: '10px', cursor: 'pointer' }}>Delete</button>
                </div>
            ))}
        </div>
    );
}

export default WorkoutList;