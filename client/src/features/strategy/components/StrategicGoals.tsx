"use client";

const StrategicGoals = () => {
  const goals = [
    { id: 1, name: 'Increase organic traffic by 20%', progress: 80, target: '100%' },
    { id: 2, name: 'Improve content engagement by 15%', progress: 65, target: '100%' },
    { id: 3, name: 'Generate 50 new leads from content', progress: 90, target: '100%' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Strategic Goals</h2>
      <div className="space-y-4">
        {goals.map(goal => (
          <div key={goal.id}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-neutral-700">{goal.name}</span>
              <span className="text-sm text-neutral-600">{goal.progress}%</span>
            </div>
            <div className="w-full bg-neutral-100 rounded-full h-2">
              <div
                className="bg-warm-amber h-2 rounded-full"
                style={{ width: `${goal.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrategicGoals;