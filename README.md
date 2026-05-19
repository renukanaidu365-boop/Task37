# Task 37 - Workout Buddy App

## What I Built

I built a Workout Tracker app where users can:
- Add workouts with title, load (kgs), and reps
- View all workouts in a list
- Delete workouts they don't need
- See when each workout was added 

## How I Built It

### Backend (Node.js + Express + MongoDB)

First, I created a Workout model with title, load, and reps fields. I added timestamps to track when each workout was created.

I tested each endpoint using Postman before connecting to frontend.

### Frontend (React + Context API + useReducer)

This was new for me. I learned about Context API to manage state across components without passing props everywhere.

I created a WorkoutContext with useReducer to handle:
- Setting workouts when fetched from backend
- Adding a new workout to the list
- Removing a workout after delete

The reducer function takes the current state and an action, then returns the new state.

### Connecting Frontend to Backend

I used Axios to make HTTP requests from React to my backend API. When the app loads, it fetches all workouts. When user adds a workout, it sends a POST request. When user clicks delete, it sends a DELETE request.

---

## Challenges I Faced

### 1. Understanding useReducer

I was confused about how useReducer works. I read the React documentation and practiced with a simple counter example first. Then I applied it to my workout state.

### 2. Context API Setup

I didn't know how to share state between components. I learned that I need to wrap my App with WorkoutProvider, then use useWorkouts hook in child components.

### 3. Time Ago Format

I wanted to show "about 2 hours ago" instead of a full date. I calculated the difference between current time and created time, then showed hours or days.

### 4. Deleting Workouts

After deleting, the list didn't update. I realized I needed to call fetchWorkouts again or update the state in reducer. I used reducer to filter out the deleted workout.

---

## How to Run My Project

### Step 1: Start MongoDB
Open PowerShell as Administrator

### step2: backend and frontend 