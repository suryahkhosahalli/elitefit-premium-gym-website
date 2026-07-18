'use client';

import React, { useState, useEffect, useRef } from 'react';
import PageShell from '@/components/layout/PageShell';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function TimerPage() {
  const [mode, setMode] = useState<'stopwatch' | 'interval' | 'tabata'>('stopwatch');
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [round, setRound] = useState(1);
  const [totalRounds, setTotalRounds] = useState(8);
  const [workTime, setWorkTime] = useState(20);
  const [restTime, setRestTime] = useState(10);
  const [phase, setPhase] = useState<'work' | 'rest'>('work');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startStopwatch = () => {
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);
  };

  const stopStopwatch = () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resetStopwatch = () => {
    stopStopwatch();
    setTime(0);
  };

  const startInterval = () => {
    setIsRunning(true);
    setPhase('work');
    setTime(workTime);
    
    intervalRef.current = setInterval(() => {
      setTime(t => {
        if (t > 1) return t - 1;
        
        if (phase === 'work') {
          setPhase('rest');
          return restTime;
        } else {
          if (round >= totalRounds) {
            stopStopwatch();
            setRound(1);
            return 0;
          }
          setRound(r => r + 1);
          setPhase('work');
          return workTime;
        }
      });
    }, 1000);
  };

  const resetInterval = () => {
    stopStopwatch();
    setTime(workTime);
    setRound(1);
    setPhase('work');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <PageShell>
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-6">
            Training Timer
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mb-8">
            Precision timing for your workouts. Stopwatch, intervals, and Tabata protocols.
          </p>

          <div className="flex gap-4 mb-8">
            <Button
              variant={mode === 'stopwatch' ? 'primary' : 'outline'}
              onClick={() => { setMode('stopwatch'); resetStopwatch(); }}
            >
              Stopwatch
            </Button>
            <Button
              variant={mode === 'interval' ? 'primary' : 'outline'}
              onClick={() => { setMode('interval'); resetInterval(); }}
            >
              Interval
            </Button>
            <Button
              variant={mode === 'tabata' ? 'primary' : 'outline'}
              onClick={() => { setMode('tabata'); setWorkTime(20); setRestTime(10); setTotalRounds(8); resetInterval(); }}
            >
              Tabata
            </Button>
          </div>

          <Card className="p-12 max-w-lg mx-auto text-center">
            {mode === 'stopwatch' && (
              <>
                <div className="font-display font-bold text-7xl md:text-8xl text-accent mb-8">
                  {formatTime(time)}
                </div>
                <div className="flex gap-4 justify-center">
                  {!isRunning ? (
                    <Button size="lg" onClick={startStopwatch}>
                      Start
                    </Button>
                  ) : (
                    <Button size="lg" variant="secondary" onClick={stopStopwatch}>
                      Stop
                    </Button>
                  )}
                  <Button size="lg" variant="outline" onClick={resetStopwatch}>
                    Reset
                  </Button>
                </div>
              </>
            )}

            {(mode === 'interval' || mode === 'tabata') && (
              <>
                <div className="mb-4">
                  <span className={`font-display font-semibold text-xl ${phase === 'work' ? 'text-accent' : 'text-text-muted'}`}>
                    {phase === 'work' ? 'WORK' : 'REST'}
                  </span>
                  <span className="text-text-secondary mx-2">•</span>
                  <span className="text-text-secondary">
                    Round {round} / {totalRounds}
                  </span>
                </div>
                <div className="font-display font-bold text-7xl md:text-8xl text-accent mb-8">
                  {formatTime(time)}
                </div>
                <div className="flex gap-4 justify-center mb-8">
                  {!isRunning ? (
                    <Button size="lg" onClick={startInterval}>
                      Start
                    </Button>
                  ) : (
                    <Button size="lg" variant="secondary" onClick={stopStopwatch}>
                      Stop
                    </Button>
                  )}
                  <Button size="lg" variant="outline" onClick={resetInterval}>
                    Reset
                  </Button>
                </div>
                {mode === 'interval' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-text-secondary block mb-2">Work Time (s)</label>
                      <input
                        type="number"
                        value={workTime}
                        onChange={(e) => setWorkTime(parseInt(e.target.value) || 20)}
                        className="w-full bg-bg-tertiary border border-border rounded-sm px-4 py-2 text-text-primary text-center"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-text-secondary block mb-2">Rest Time (s)</label>
                      <input
                        type="number"
                        value={restTime}
                        onChange={(e) => setRestTime(parseInt(e.target.value) || 10)}
                        className="w-full bg-bg-tertiary border border-border rounded-sm px-4 py-2 text-text-primary text-center"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-text-secondary block mb-2">Total Rounds</label>
                      <input
                        type="number"
                        value={totalRounds}
                        onChange={(e) => setTotalRounds(parseInt(e.target.value) || 8)}
                        className="w-full bg-bg-tertiary border border-border rounded-sm px-4 py-2 text-text-primary text-center"
                      />
                    </div>
                  </div>
                )}
              </>
            )}
          </Card>
        </div>
      </section>
    </PageShell>
  );
}
