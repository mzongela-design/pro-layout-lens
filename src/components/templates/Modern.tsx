import React from 'react';
import { DocumentData } from '../../types/document';
import { Mail, Phone, MapPin } from 'lucide-react';

interface Props {
  data: DocumentData;
}

export const ModernTemplate: React.FC<Props> = ({ data }) => {
  const subtotal = data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const tax = subtotal * data.taxRate;
  const total = subtotal + tax;

  return (
    <div className="bg-white p-8 md:p-12 shadow-sm min-h-[1056px] flex flex-col font-sans text-slate-800">
      <div className="flex justify-between items-start mb-12">
        <div>
          {data.sender.logo ? (
            <img src={data.sender.logo} alt={data.sender.name} className="h-12 w-auto mb-4" />
          ) : (
            <div className="text-2xl font-bold text-primary mb-4">{data.sender.name}</div>
          )}
          <div className="space-y-1 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>{data.sender.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5" />
              <span>{data.sender.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5" />
              <span>{data.sender.phone}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900 mb-2">Invoice</h1>
          <div className="text-slate-500 font-medium">#{data.number}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Bill To</h3>
          <div className="font-bold text-lg mb-1">{data.client.name}</div>
          <div className="text-sm text-slate-500 whitespace-pre-line">{data.client.address}</div>
          <div className="text-sm text-slate-500 mt-2">{data.client.email}</div>
        </div>
        <div className="flex flex-col items-end">
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <span className="text-slate-400 font-medium">Issue Date:</span>
            <span className="font-bold text-right">{data.date}</span>
            <span className="text-slate-400 font-medium">Due Date:</span>
            <span className="font-bold text-right text-primary">{data.dueDate}</span>
          </div>
        </div>
      </div>

      <div className="flex-grow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-slate-900">
              <th className="py-4 font-bold text-sm uppercase tracking-wider">Description</th>
              <th className="py-4 font-bold text-sm uppercase tracking-wider text-right">Qty</th>
              <th className="py-4 font-bold text-sm uppercase tracking-wider text-right">Price</th>
              <th className="py-4 font-bold text-sm uppercase tracking-wider text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.items.map((item) => (
              <tr key={item.id}>
                <td className="py-4 font-medium">{item.description}</td>
                <td className="py-4 text-right text-slate-600">{item.quantity}</td>
                <td className="py-4 text-right text-slate-600">
                  ${item.unitPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="py-4 text-right font-bold">
                  ${(item.quantity * item.unitPrice).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 flex justify-end">
        <div className="w-64 space-y-3">
          <div className="flex justify-between text-slate-500">
            <span>Subtotal</span>
            <span>${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Tax ({(data.taxRate * 100).toFixed(0)}%)</span>
            <span>${tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between pt-3 border-t-2 border-slate-900 font-black text-xl">
            <span>Total</span>
            <span className="text-primary">${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
      </div>

      {data.notes && (
        <div className="mt-12 pt-8 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Notes</h3>
          <p className="text-sm text-slate-500 italic">{data.notes}</p>
        </div>
      )}
    </div>
  );
};
