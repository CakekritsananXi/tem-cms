import ContentPillarsStrategy from './components/ContentPillarsStrategy.tsx';
import ContentBriefs from './components/ContentBriefs.tsx';
import StrategicGoals from './components/StrategicGoals.tsx';
import StrategyOverview from './components/StrategyOverview.tsx';

const Strategy = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Content Strategy</h1>
        <p className="text-neutral-600">Define your strategic approach and create comprehensive content plans</p>
      </div>

      {/* Strategy Overview */}
      <StrategyOverview />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ContentBriefs />
          <ContentPillarsStrategy />
        </div>
        
        <div>
          <StrategicGoals />
        </div>
      </div>
    </div>
  );
};

export default Strategy;