import React, { useState } from 'react';

function WorkoutForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [load, setLoad] = useState('');
    const [reps, setReps] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!title || !load || !reps) {
            setError('All fields required');
            return;
        }
        
        setLoading(true);
        setError('');
        
        try {
            await onAdd({ title, load: Number(load), reps: Number(reps) });
            setTitle('');
            setLoad('');
            setReps('');
        } catch (err) {
            setError('Failed to add workout');
        }
        
        setLoading(false);
    };

    return (
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
            <h2>Add New Workout</h2>
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Workout Title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '10px', margin: '5px 0', border: '1px solid #ddd', borderRadius: '5px' }} required />
                <input type="number" placeholder="Load (kgs)" value={load} onChange={(e) => setLoad(e.target.value)} style={{ width: '100%', padding: '10px', margin: '5px 0', border: '1px solid #ddd', borderRadius: '5px' }} required />
                <input type="number" placeholder="Reps" value={reps} onChange={(e) => setReps(e.target.value)} style={{ width: '100%', padding: '10px', margin: '5px 0', border: '1px solid #ddd', borderRadius: '5px' }} required />
                <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}>{loading ? 'Adding...' : 'Add Workout'}</button>
            </form>
        </div>
    );
}

export default WorkoutForm;