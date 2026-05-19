const Workout = require('../models/Workout');

// Get all workouts
async function getWorkouts(req, res) {
    try {
        const workouts = await Workout.find().sort({ createdAt: -1 });
        res.json({ success: true, workouts });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Add new workout
async function addWorkout(req, res) {
    const { title, load, reps } = req.body;
    
    if (!title || !load || !reps) {
        return res.status(400).json({ error: 'All fields required' });
    }
    
    try {
        const workout = new Workout({ title, load, reps });
        await workout.save();
        res.status(201).json({ success: true, workout });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Delete workout
async function deleteWorkout(req, res) {
    try {
        await Workout.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = { getWorkouts, addWorkout, deleteWorkout };