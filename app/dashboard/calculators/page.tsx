'use client';

import React, { useState } from 'react';
import PageShell from '@/components/layout/PageShell';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Radio from '@/components/ui/Radio';

export default function CalculatorsPage() {
  const [calculator, setCalculator] = useState<'bmi' | 'tdee' | 'one-rep-max'>('bmi');
  const [bmi, setBmi] = useState({ weight: '', height: '' });
  const [tdee, setTdee] = useState({ weight: '', height: '', age: '', gender: 'male', activity: '1.2' });
  const [oneRepMax, setOneRepMax] = useState({ weight: '', reps: '' });
  const [result, setResult] = useState<string | null>(null);

  const calculateBMI = () => {
    const weight = parseFloat(bmi.weight);
    const height = parseFloat(bmi.height) / 100; // cm to m
    
    if (!weight || !height) return;
    
    const bmiValue = weight / (height * height);
    let category = '';
    
    if (bmiValue < 18.5) category = 'Underweight';
    else if (bmiValue < 25) category = 'Normal';
    else if (bmiValue < 30) category = 'Overweight';
    else category = 'Obese';
    
    setResult(`BMI: ${bmiValue.toFixed(1)} - ${category}`);
  };

  const calculateTDEE = () => {
    const weight = parseFloat(tdee.weight);
    const height = parseFloat(tdee.height);
    const age = parseFloat(tdee.age);
    const activity = parseFloat(tdee.activity);
    
    if (!weight || !height || !age) return;
    
    let bmr: number;
    if (tdee.gender === 'male') {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
    
    const tdeeValue = bmr * activity;
    setResult(`TDEE: ${tdeeValue.toFixed(0)} calories/day`);
  };

  const calculateOneRepMax = () => {
    const weight = parseFloat(oneRepMax.weight);
    const reps = parseFloat(oneRepMax.reps);
    
    if (!weight || !reps) return;
    
    // Epley formula
    const max = weight * (1 + reps / 30);
    setResult(`Estimated 1RM: ${max.toFixed(1)} lbs`);
  };

  const handleCalculate = () => {
    switch (calculator) {
      case 'bmi':
        calculateBMI();
        break;
      case 'tdee':
        calculateTDEE();
        break;
      case 'one-rep-max':
        calculateOneRepMax();
        break;
    }
  };

  return (
    <PageShell>
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-6">
            Fitness Calculators
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mb-8">
            Calculate your BMI, TDEE, and estimated one-rep max to optimize your training.
          </p>

          <div className="flex gap-4 mb-8">
            <Button
              variant={calculator === 'bmi' ? 'primary' : 'outline'}
              onClick={() => { setCalculator('bmi'); setResult(null); }}
            >
              BMI
            </Button>
            <Button
              variant={calculator === 'tdee' ? 'primary' : 'outline'}
              onClick={() => { setCalculator('tdee'); setResult(null); }}
            >
              TDEE
            </Button>
            <Button
              variant={calculator === 'one-rep-max' ? 'primary' : 'outline'}
              onClick={() => { setCalculator('one-rep-max'); setResult(null); }}
            >
              1-Rep Max
            </Button>
          </div>

          <Card className="p-6 max-w-xl mx-auto">
            {calculator === 'bmi' && (
              <div className="space-y-4">
                <Input
                  label="Weight (kg)"
                  type="number"
                  value={bmi.weight}
                  onChange={(e) => setBmi({ ...bmi, weight: e.target.value })}
                />
                <Input
                  label="Height (cm)"
                  type="number"
                  value={bmi.height}
                  onChange={(e) => setBmi({ ...bmi, height: e.target.value })}
                />
              </div>
            )}

            {calculator === 'tdee' && (
              <div className="space-y-4">
                <Input
                  label="Weight (kg)"
                  type="number"
                  value={tdee.weight}
                  onChange={(e) => setTdee({ ...tdee, weight: e.target.value })}
                />
                <Input
                  label="Height (cm)"
                  type="number"
                  value={tdee.height}
                  onChange={(e) => setTdee({ ...tdee, height: e.target.value })}
                />
                <Input
                  label="Age"
                  type="number"
                  value={tdee.age}
                  onChange={(e) => setTdee({ ...tdee, age: e.target.value })}
                />
                <div className="space-y-2">
                  <label className="text-sm text-text-secondary">Gender</label>
                  <div className="flex gap-4">
                    <Radio
                      id="gender-male"
                      name="gender"
                      label="Male"
                      checked={tdee.gender === 'male'}
                      onChange={() => setTdee({ ...tdee, gender: 'male' })}
                    />
                    <Radio
                      id="gender-female"
                      name="gender"
                      label="Female"
                      checked={tdee.gender === 'female'}
                      onChange={() => setTdee({ ...tdee, gender: 'female' })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-text-secondary">Activity Level</label>
                  <select
                    className="w-full bg-bg-tertiary border border-border rounded-sm px-4 py-3 text-text-primary"
                    value={tdee.activity}
                    onChange={(e) => setTdee({ ...tdee, activity: e.target.value })}
                  >
                    <option value="1.2">Sedentary (little or no exercise)</option>
                    <option value="1.375">Light (exercise 1-3 days/week)</option>
                    <option value="1.55">Moderate (exercise 3-5 days/week)</option>
                    <option value="1.725">Active (exercise 6-7 days/week)</option>
                    <option value="1.9">Very Active (hard exercise daily)</option>
                  </select>
                </div>
              </div>
            )}

            {calculator === 'one-rep-max' && (
              <div className="space-y-4">
                <Input
                  label="Weight Lifted (lbs)"
                  type="number"
                  value={oneRepMax.weight}
                  onChange={(e) => setOneRepMax({ ...oneRepMax, weight: e.target.value })}
                />
                <Input
                  label="Reps Completed"
                  type="number"
                  value={oneRepMax.reps}
                  onChange={(e) => setOneRepMax({ ...oneRepMax, reps: e.target.value })}
                />
              </div>
            )}

            <Button className="w-full mt-6" onClick={handleCalculate}>
              Calculate
            </Button>

            {result && (
              <div className="mt-6 p-4 bg-bg-tertiary rounded-lg text-center">
                <p className="font-display font-semibold text-xl text-accent">{result}</p>
              </div>
            )}
          </Card>
        </div>
      </section>
    </PageShell>
  );
}
