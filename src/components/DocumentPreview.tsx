import React from 'react';
import { DocumentData, TemplateId } from '../types/document';
import { ModernTemplate } from './templates/Modern';
import { ClassicTemplate } from './templates/Classic';
import { MinimalTemplate } from './templates/Minimal';

interface Props {
  data: DocumentData;
  templateId: TemplateId;
}

export const DocumentPreview: React.FC<Props> = ({ data, templateId }) => {
  const renderTemplate = () => {
    switch (templateId) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'classic':
        return <ClassicTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      default:
        return <ModernTemplate data={data} />;
    }
  };

  return (
    <div className="w-full max-w-[800px] mx-auto shadow-2xl rounded-sm overflow-hidden bg-white ring-1 ring-slate-200">
      {renderTemplate()}
    </div>
  );
};
