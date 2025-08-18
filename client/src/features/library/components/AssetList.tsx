"use client";

import { Image, FileText, Video, Folder } from 'lucide-react';

const AssetList = () => {
  const assets = [
    { id: 1, name: 'Brand Guidelines V2', type: 'document', size: '2.5 MB', lastModified: '2024-05-10', icon: FileText, color: 'text-sage' },
    { id: 2, name: 'Product Showcase Video', type: 'video', size: '50 MB', lastModified: '2024-05-08', icon: Video, color: 'text-warm-blue' },
    { id: 3, name: 'Social Media Templates', type: 'folder', size: '12 items', lastModified: '2024-05-12', icon: Folder, color: 'text-dusty-purple' },
    { id: 4, name: 'Team Headshots', type: 'image', size: '1.8 MB', lastModified: '2024-05-05', icon: Image, color: 'text-soft-emerald' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="hidden sm:grid grid-cols-4 gap-4 pb-3 border-b border-neutral-200 text-sm font-medium text-neutral-600">
        <div>Name</div>
        <div>Type</div>
        <div>Size</div>
        <div>Last Modified</div>
      </div>
      <ul className="divide-y divide-neutral-100">
        {assets.map(asset => (
          <li key={asset.id} className="grid grid-cols-1 sm:grid-cols-4 gap-4 py-4 items-center hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
            <div className="flex items-center space-x-3">
              <asset.icon className={`w-5 h-5 ${asset.color}`} />
              <span className="text-base font-medium text-neutral-800">{asset.name}</span>
            </div>
            <div className="text-sm text-neutral-600 capitalize">{asset.type}</div>
            <div className="text-sm text-neutral-600">{asset.size}</div>
            <div className="text-sm text-neutral-600">{asset.lastModified}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AssetList;