import React, { useEffect } from 'react';
import { WorkoutProvider, useWorkouts } from './context/WorkoutContext';
import WorkoutList from './components/WorkoutList';
import WorkoutForm from './components/WorkoutForm';
import './App.css';

function AppContent() {
    const { workouts, fetchWorkouts, addWorkout, deleteWorkout } = useWorkouts();

    useEffect(() => {
        fetchWorkouts();
    }, []);

    return (
        <div className="container">
            <h1>💪 Workout Buddy</h1>
            
            <div className="two-columns">
                <WorkoutList workouts={workouts} onDelete={deleteWorkout} />
                <WorkoutForm onAdd={addWorkout} />
            </div>
        </div>
    );
}

function App() {
    return (
        <WorkoutProvider>
            <AppContent />
        </WorkoutProvider>
    );
}

export default App;