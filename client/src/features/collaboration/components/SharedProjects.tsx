"use client";

import { FolderOpen, Users } from 'lucide-react';

const SharedProjects = () => {
  const projects = [
    { id: 1, name: 'Q3 Content Plan', members: 3, lastActivity: '2 days ago' },
    { id: 2, name: 'Website Redesign Content', members: 2, lastActivity: 'Yesterday' },
    { id: 3, name: 'Social Media Strategy 2024', members: 4, lastActivity: '1 week ago' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Shared Projects</h2>
      <ul className="space-y-4">
        {projects.map(project => (
          <li key={project.id} className="flex items-center justify-between border border-neutral-200 rounded-xl p-4 hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
            <div className="flex items-center space-x-3">
              <FolderOpen className="w-5 h-5 text-sage" />
              <div>
                <p className="text-sm font-medium text-neutral-800">{project.name}</p>
                <p className="text-xs text-neutral-500">Last activity: {project.lastActivity}</p>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-xs text-neutral-600">
              <Users className="w-4 h-4" />
              <span>{project.members}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SharedProjects;