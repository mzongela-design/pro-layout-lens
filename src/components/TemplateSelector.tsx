import React from 'react';
import { TemplateId } from '../types/document';
import { Layout, FileText, Minus } from 'lucide-react';
import { cn } from '../lib/utils';

interface TemplateOption {
  id: TemplateId;
  name: string;
  description: string;
  icon: React.ReactNode;
}

const templates: TemplateOption[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Bold headers and high-contrast layout',
    icon: <Layout className="w-5 h-5" />,
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Elegant serif fonts and traditional borders',
    icon: <FileText className="w-5 h-5" />,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean whitespace and focus on typography',
    icon: <Minus className="w-5 h-5" />,
  },
];

interface Props {
  selectedId: TemplateId;
  onSelect: (id: TemplateId) => void;
}

export const TemplateSelector: React.FC<Props> = ({ selectedId, onSelect }) => {
  return (
    <div className="grid grid-cols-1 gap-3">
      <h3 className="text-sm font-semibold text-slate-900 mb-2 uppercase tracking-wider">Choose Layout</h3>
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => onSelect(template.id)}
          className={cn(
            "flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all hover:bg-slate-50",
            selectedId === template.id
              ? "border-primary bg-primary/5 ring-4 ring-primary/10"
              : "border-slate-100 bg-white hover:border-slate-200"
          )}
        >
          <div className={cn(
            "p-2 rounded-lg",
            selectedId === template.id ? "bg-primary text-white" : "bg-slate-100 text-slate-500"
          )}>
            {template.icon}
          </div>
          <div>
            <div className="font-bold text-slate-900">{template.name}</div>
            <div className="text-xs text-slate-500">{template.description}</div>
          </div>
        </button>
      ))}
    </div>
  );
};
