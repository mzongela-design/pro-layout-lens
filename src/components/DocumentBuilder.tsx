import React, { useState, useEffect } from 'react';
import { DocumentData, TemplateId, DocumentItem } from '../types/document';
import { TemplateSelector } from './TemplateSelector';
import { DocumentPreview } from './DocumentPreview';
import { Printer, Download, Save, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { toast } from 'sonner';

const MOCK_DATA: DocumentData = {
  id: '1',
  number: 'INV-2024-001',
  date: 'March 14, 2024',
  dueDate: 'March 28, 2024',
  sender: {
    name: 'Pixel Perfect Design',
    address: '123 Creative Suite, San Francisco, CA 94103',
    email: 'hello@pixelperfect.com',
    phone: '+1 (555) 000-1234',
  },
  client: {
    name: 'Acme Corporation',
    address: '456 Enterprise Way, Building 4, Suite 200, Seattle, WA 98101',
    email: 'billing@acme.corp',
    phone: '+1 (555) 999-8888',
  },
  items: [
    { id: '1', description: 'Brand Identity Design', quantity: 1, unitPrice: 2500 },
    { id: '2', description: 'Website Development (React)', quantity: 40, unitPrice: 120 },
    { id: '3', description: 'UI/UX Consulting', quantity: 10, unitPrice: 150 },
  ],
  taxRate: 0.1,
  notes: 'Please include the invoice number on your wire transfer. Payment is due within 14 days.',
};

export const DocumentBuilder: React.FC = () => {
  const [data, setData] = useState<DocumentData>(() => {
    const saved = localStorage.getItem('invoice-data');
    return saved ? JSON.parse(saved) : MOCK_DATA;
  });

  const [templateId, setTemplateId] = useState<TemplateId>(() => {
    return (localStorage.getItem('invoice-template') as TemplateId) || 'modern';
  });

  useEffect(() => {
    localStorage.setItem('invoice-data', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('invoice-template', templateId);
  }, [templateId]);

  const updateItem = (id: string, field: keyof DocumentItem, value: string | number) => {
    setData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const addItem = () => {
    const newItem: DocumentItem = {
      id: Math.random().toString(36).substr(2, 9),
      description: 'New Item',
      quantity: 1,
      unitPrice: 0,
    };
    setData(prev => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id: string) => {
    setData(prev => ({ ...prev, items: prev.items.filter(item => item.id !== id) }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black text-xl">D</div>
          <div>
            <h1 className="font-bold text-slate-900 leading-tight">Document Builder</h1>
            <p className="text-xs text-slate-500">Create & Customize Invoices</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => toast.success('Saved to local storage')} className="gap-2">
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">Save</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export PDF</span>
          </Button>
          <Button size="sm" onClick={handlePrint} className="gap-2">
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </Button>
        </div>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        {/* Sidebar - Editor */}
        <aside className="w-full lg:w-[400px] border-r border-slate-200 bg-white overflow-y-auto p-6 space-y-8 no-print">
          <TemplateSelector selectedId={templateId} onSelect={setTemplateId} />

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Document Details</h3>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400">Invoice Number</label>
                  <Input 
                    value={data.number} 
                    onChange={e => setData(prev => ({ ...prev, number: e.target.value }))}
                    className="bg-slate-50 border-transparent focus:bg-white focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Date</label>
                    <Input 
                      value={data.date} 
                      onChange={e => setData(prev => ({ ...prev, date: e.target.value }))}
                      className="bg-slate-50 border-transparent focus:bg-white focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Due Date</label>
                    <Input 
                      value={data.dueDate} 
                      onChange={e => setData(prev => ({ ...prev, dueDate: e.target.value }))}
                      className="bg-slate-50 border-transparent focus:bg-white focus:border-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Line Items</h3>
                <Button variant="ghost" size="sm" onClick={addItem} className="h-7 text-primary hover:text-primary hover:bg-primary/10 gap-1 px-2">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Item</span>
                </Button>
              </div>
              <div className="space-y-3">
                {data.items.map((item) => (
                  <Card key={item.id} className="p-3 bg-slate-50 border-transparent space-y-2">
                    <div className="flex gap-2">
                      <Input 
                        value={item.description} 
                        onChange={e => updateItem(item.id, 'description', e.target.value)}
                        placeholder="Description"
                        className="h-8 text-sm bg-white"
                      />
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeItem(item.id)}
                        className="h-8 w-8 text-slate-400 hover:text-destructive shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 space-y-1">
                        <label className="text-[9px] font-bold uppercase text-slate-400 px-1">Qty</label>
                        <Input 
                          type="number"
                          value={item.quantity} 
                          onChange={e => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                          className="h-8 text-sm bg-white text-right"
                        />
                      </div>
                      <div className="flex-1 space-y-1">
                        <label className="text-[9px] font-bold uppercase text-slate-400 px-1">Price</label>
                        <Input 
                          type="number"
                          value={item.unitPrice} 
                          onChange={e => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                          className="h-8 text-sm bg-white text-right"
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Preview Area */}
        <div className="flex-grow bg-slate-100 overflow-y-auto p-4 md:p-12 preview-area">
          <DocumentPreview data={data} templateId={templateId} />
        </div>
      </main>
    </div>
  );
};
