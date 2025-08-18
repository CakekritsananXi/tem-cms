"use client";

const ContentPerformance = () => {
  const contentItems = [
    { id: 1, title: 'Blog Post: The Future of AI', views: '1.5K', engagement: '12%', type: 'Blog' },
    { id: 2, title: 'Social Media Campaign: Summer Sale', views: '2.1K', engagement: '18%', type: 'Social' },
    { id: 3, title: 'Newsletter: April Recap', views: '900', engagement: '10%', type: 'Email' },
    { id: 4, title: 'Video: Product Demo', views: '3.2K', engagement: '25%', type: 'Video' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Top Performing Content</h2>
      <ul className="space-y-4">
        {contentItems.map(item => (
          <li key={item.id} className="flex items-center justify-between border border-neutral-200 rounded-xl p-4">
            <div>
              <p className="text-sm font-medium text-neutral-800">{item.title}</p>
              <p className="text-xs text-neutral-500">{item.type}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-neutral-800">{item.views}</p>
                <p className="text-xs text-neutral-500">Views</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-neutral-800">{item.engagement}</p>
                <p className="text-xs text-neutral-500">Engagement</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContentPerformance;