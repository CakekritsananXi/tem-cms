"use client";

import { Folder, FileText, Image, Video } from 'lucide-react';

const FolderTree = () => {
  const folders = [
    { name: 'All Assets', icon: Folder, items: 25 },
    { name: 'Documents', icon: FileText, items: 8 },
    { name: 'Images', icon: Image, items: 10 },
    { name: 'Videos', icon: Video, items: 5 },
    { name: 'Templates', icon: Folder, items: 2 },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Folders</h2>
      <ul className="space-y-2">
        {folders.map(folder => (
          <li key={folder.name}>
            <button className="flex items-center justify-between w-full px-3 py-2 rounded-xl hover:bg-neutral-100 transition-colors duration-200">
              <div className="flex items-center space-x-3">
                <folder.icon className="w-5 h-5 text-neutral-600" />
                <span className="text-sm font-medium text-neutral-800">{folder.name}</span>
              </div>
              <span className="text-xs text-neutral-500">{folder.items}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FolderTree;