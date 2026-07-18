'use client';

import React, { useState, useEffect } from 'react';
import PageShell from '@/components/layout/PageShell';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';

interface Workout {
  id: string;
  name: string;
  exercises: { name: string; sets: number; reps: number }[];
  completed: boolean;
}

export default function WorkoutPlannerPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [newWorkoutName, setNewWorkoutName] = useState('');
  const [isAddingWorkout, setIsAddingWorkout] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('elitefit-workouts');
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWorkouts(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('elitefit-workouts', JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = () => {
    if (!newWorkoutName.trim()) return;
    
    const newWorkout: Workout = {
      id: Date.now().toString(),
      name: newWorkoutName,
      exercises: [],
      completed: false,
    };
    
    setWorkouts([...workouts, newWorkout]);
    setNewWorkoutName('');
    setIsAddingWorkout(false);
  };

  const toggleComplete = (id: string) => {
    setWorkouts(workouts.map(w => 
      w.id === id ? { ...w, completed: !w.completed } : w
    ));
  };

  const deleteWorkout = (id: string) => {
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  return (
    <PageShell>
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-6">
            Workout Planner
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mb-8">
            Plan and track your workouts. Build custom routines and track your progress.
          </p>

          <div className="mb-8">
            {!isAddingWorkout ? (
              <Button onClick={() => setIsAddingWorkout(true)}>
                + Create Workout
              </Button>
            ) : (
              <div className="flex gap-4 items-end">
                <Input
                  label="Workout Name"
                  value={newWorkoutName}
                  onChange={(e) => setNewWorkoutName(e.target.value)}
                  placeholder="e.g., Monday Upper Body"
                />
                <Button onClick={addWorkout}>Add</Button>
                <Button variant="outline" onClick={() => setIsAddingWorkout(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workouts.map((workout) => (
              <Card key={workout.id} className={`p-6 ${workout.completed ? 'opacity-60' : ''}`}>
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display font-semibold text-xl text-text-primary">
                    {workout.name}
                  </h3>
                  <button
                    onClick={() => deleteWorkout(workout.id)}
                    className="text-text-muted hover:text-error transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-sm text-text-secondary mb-4">
                  {workout.exercises.length} exercises
                </p>
                <Button
                  variant={workout.completed ? 'outline' : 'primary'}
                  className="w-full"
                  onClick={() => toggleComplete(workout.id)}
                >
                  {workout.completed ? 'Mark Incomplete' : 'Mark Complete'}
                </Button>
              </Card>
            ))}
          </div>

          {workouts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text-secondary">No workouts yet. Create your first workout to get started.</p>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
