"use client";

import { Image, FileText, Video, Folder } from 'lucide-react';

const AssetGrid = () => {
  const assets = [
    { id: 1, name: 'Brand Guidelines V2', type: 'document', icon: FileText, color: 'text-sage' },
    { id: 2, name: 'Product Showcase Video', type: 'video', icon: Video, color: 'text-warm-blue' },
    { id: 3, name: 'Social Media Templates', type: 'folder', icon: Folder, color: 'text-dusty-purple' },
    { id: 4, name: 'Team Headshots', type: 'image', icon: Image, color: 'text-soft-emerald' },
    { id: 5, name: 'Q2 Report Infographic', type: 'image', icon: Image, color: 'text-sage' },
    { id: 6, name: 'Blog Post Template', type: 'document', icon: FileText, color: 'text-warm-blue' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {assets.map(asset => (
        <div key={asset.id} className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100 text-center hover:shadow-medium transition-shadow duration-250 cursor-pointer">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 ${asset.color}/10`}>
            <asset.icon className={`w-6 h-6 ${asset.color}`} />
          </div>
          <h3 className="text-base font-medium text-neutral-900 mb-1">{asset.name}</h3>
          <p className="text-sm text-neutral-600 capitalize">{asset.type}</p>
        </div>
      ))}
    </div>
  );
};

export default AssetGrid;