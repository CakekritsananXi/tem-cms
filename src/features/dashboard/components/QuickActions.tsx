"use client";

const QuickActions = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-sage/10 text-sage px-4 py-3 rounded-xl font-medium hover:bg-sage/20 transition-colors duration-200">
          New Content
        </button>
        <button className="bg-warm-blue/10 text-warm-blue px-4 py-3 rounded-xl font-medium hover:bg-warm-blue/20 transition-colors duration-200">
          Capture Idea
        </button>
        <button className="bg-dusty-purple/10 text-dusty-purple px-4 py-3 rounded-xl font-medium hover:bg-dusty-purple/20 transition-colors duration-200">
          Create Brief
        </button>
        <button className="bg-soft-emerald/10 text-soft-emerald px-4 py-3 rounded-xl font-medium hover:bg-soft-emerald/20 transition-colors duration-200">
          View Analytics
        </button>
      </div>
    </div>
  );
};

export default QuickActions;