'use client';

import React, { useState, useEffect } from 'react';
import PageShell from '@/components/layout/PageShell';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';

interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
}

export default function GoalTrackerPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoal, setNewGoal] = useState({
    name: '',
    target: '',
    current: '',
    unit: '',
    deadline: '',
  });
  const [isAddingGoal, setIsAddingGoal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('elitefit-goals');
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGoals(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('elitefit-goals', JSON.stringify(goals));
  }, [goals]);

  const addGoal = () => {
    if (!newGoal.name || !newGoal.target || !newGoal.unit) return;
    
    const goal: Goal = {
      id: Date.now().toString(),
      name: newGoal.name,
      target: parseFloat(newGoal.target),
      current: parseFloat(newGoal.current) || 0,
      unit: newGoal.unit,
      deadline: newGoal.deadline,
    };
    
    setGoals([...goals, goal]);
    setNewGoal({ name: '', target: '', current: '', unit: '', deadline: '' });
    setIsAddingGoal(false);
  };

  const updateProgress = (id: string, current: number) => {
    setGoals(goals.map(g => 
      g.id === id ? { ...g, current: Math.min(current, g.target) } : g
    ));
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <PageShell>
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-6">
            Goal Tracker
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mb-8">
            Set ambitious goals. Track your progress. Achieve what matters.
          </p>

          <div className="mb-8">
            {!isAddingGoal ? (
              <Button onClick={() => setIsAddingGoal(true)}>
                + Add Goal
              </Button>
            ) : (
              <Card className="p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Goal Name"
                    value={newGoal.name}
                    onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                    placeholder="e.g., Bench Press"
                  />
                  <Input
                    label="Target"
                    type="number"
                    value={newGoal.target}
                    onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                    placeholder="e.g., 200"
                  />
                  <Input
                    label="Current"
                    type="number"
                    value={newGoal.current}
                    onChange={(e) => setNewGoal({ ...newGoal, current: e.target.value })}
                    placeholder="e.g., 150"
                  />
                  <Input
                    label="Unit"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                    placeholder="e.g., lbs"
                  />
                  <Input
                    label="Deadline"
                    type="date"
                    value={newGoal.deadline}
                    onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                  />
                </div>
                <div className="flex gap-4 mt-4">
                  <Button onClick={addGoal}>Add Goal</Button>
                  <Button variant="outline" onClick={() => setIsAddingGoal(false)}>
                    Cancel
                  </Button>
                </div>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            {goals.map((goal) => {
              const percentage = (goal.current / goal.target) * 100;
              const isComplete = percentage >= 100;
              
              return (
                <Card key={goal.id} className={`p-6 ${isComplete ? 'border-accent' : ''}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-display font-semibold text-xl text-text-primary">
                        {goal.name}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {goal.current} / {goal.target} {goal.unit}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {isComplete && (
                        <span className="text-accent font-medium">Complete!</span>
                      )}
                      <button
                        onClick={() => deleteGoal(goal.id)}
                        className="text-text-muted hover:text-error transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <ProgressBar
                    value={goal.current}
                    max={goal.target}
                    showValue
                    label="Progress"
                  />
                  <div className="mt-4">
                    <Input
                      type="number"
                      placeholder="Update current value"
                      className="w-full"
                      onChange={(e) => {
                        const value = parseFloat(e.target.value);
                        if (!isNaN(value)) {
                          updateProgress(goal.id, value);
                        }
                      }}
                    />
                  </div>
                </Card>
              );
            })}
          </div>

          {goals.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text-secondary">No goals yet. Add your first goal to start tracking.</p>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
