const express = require('express');
const router = express.Router();
const { getWorkouts, addWorkout, deleteWorkout } = require('../controllers/workoutController');

router.get('/workouts', getWorkouts);
router.post('/workouts', addWorkout);
router.delete('/workouts/:id', deleteWorkout);

module.exports = router;