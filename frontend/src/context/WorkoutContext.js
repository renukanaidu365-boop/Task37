import React, { createContext, useReducer, useContext } from 'react';
import axios from 'axios';

const WorkoutContext = createContext();
const API_URL = 'http://localhost:5000/api';

// Reducer function
function workoutReducer(state, action) {
    switch (action.type) {
        case 'SET_WORKOUTS':
            return { workouts: action.payload };
        case 'ADD_WORKOUT':
            return { workouts: [action.payload, ...state.workouts] };
        case 'DELETE_WORKOUT':
            return { workouts: state.workouts.filter(w => w._id !== action.payload) };
        default:
            return state;
    }
}

export function WorkoutProvider({ children }) {
    const [state, dispatch] = useReducer(workoutReducer, { workouts: [] });

    const fetchWorkouts = async () => {
        const res = await axios.get(`${API_URL}/workouts`);
        dispatch({ type: 'SET_WORKOUTS', payload: res.data.workouts });
    };

    const addWorkout = async (workout) => {
        const res = await axios.post(`${API_URL}/workouts`, workout);
        dispatch({ type: 'ADD_WORKOUT', payload: res.data.workout });
        return res.data;
    };

    const deleteWorkout = async (id) => {
        await axios.delete(`${API_URL}/workouts/${id}`);
        dispatch({ type: 'DELETE_WORKOUT', payload: id });
    };

    return (
        <WorkoutContext.Provider value={{ workouts: state.workouts, fetchWorkouts, addWorkout, deleteWorkout }}>
            {children}
        </WorkoutContext.Provider>
    );
}

export function useWorkouts() {
    return useContext(WorkoutContext);
}