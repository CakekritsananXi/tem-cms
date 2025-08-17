"use client";

const ContentPillars = () => {
  const pillars = [
    { name: 'Thought Leadership', progress: 75, color: 'bg-sage' },
    { name: 'Product Education', progress: 90, color: 'bg-warm-blue' },
    { name: 'Industry Insights', progress: 60, color: 'bg-dusty-purple' },
    { name: 'Community Building', progress: 80, color: 'bg-soft-emerald' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Content Pillars</h2>
      <div className="space-y-4">
        {pillars.map(pillar => (
          <div key={pillar.name}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-neutral-700">{pillar.name}</span>
              <span className="text-sm text-neutral-600">{pillar.progress}%</span>
            </div>
            <div className="w-full bg-neutral-100 rounded-full h-2">
              <div
                className={`${pillar.color} h-2 rounded-full`}
                style={{ width: `${pillar.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentPillars;