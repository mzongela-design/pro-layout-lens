export interface DocumentItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface DocumentData {
  id: string;
  number: string;
  date: string;
  dueDate: string;
  sender: {
    name: string;
    address: string;
    email: string;
    phone: string;
    logo?: string;
  };
  client: {
    name: string;
    address: string;
    email: string;
    phone: string;
  };
  items: DocumentItem[];
  taxRate: number;
  notes?: string;
}

export type TemplateId = 'modern' | 'classic' | 'minimal';
