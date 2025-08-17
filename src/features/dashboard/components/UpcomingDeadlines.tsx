"use client";

const UpcomingDeadlines = () => {
  const deadlines = [
    { id: 1, title: 'Blog Post: Q2 Market Trends', date: 'May 15', status: 'Draft' },
    { id: 2, title: 'Social Media Campaign: Summer Sale', date: 'May 20', status: 'Review' },
    { id: 3, title: 'Newsletter: April Recap', date: 'May 25', status: 'Approved' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Upcoming Deadlines</h2>
      <ul className="space-y-4">
        {deadlines.map(item => (
          <li key={item.id} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-800">{item.title}</p>
              <p className="text-xs text-neutral-500">{item.date}</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 text-neutral-600">
              {item.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingDeadlines;