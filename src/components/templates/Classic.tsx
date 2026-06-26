import React from 'react';
import { DocumentData } from '../../types/document';

interface Props {
  data: DocumentData;
}

export const ClassicTemplate: React.FC<Props> = ({ data }) => {
  const subtotal = data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const tax = subtotal * data.taxRate;
  const total = subtotal + tax;

  return (
    <div className="bg-white p-12 shadow-sm min-h-[1056px] flex flex-col font-serif text-gray-900 border-[12px] border-gray-50">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-light tracking-widest uppercase mb-4 border-b border-gray-200 pb-4">
          {data.sender.name}
        </h1>
        <div className="text-sm text-gray-500 flex justify-center gap-6 italic">
          <span>{data.sender.address}</span>
          <span>•</span>
          <span>{data.sender.email}</span>
          <span>•</span>
          <span>{data.sender.phone}</span>
        </div>
      </div>

      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-900 inline-block pr-8">Invoice To</h2>
          <div className="font-bold text-lg">{data.client.name}</div>
          <div className="text-gray-600 whitespace-pre-line">{data.client.address}</div>
          <div className="text-gray-600 mt-1">{data.client.email}</div>
        </div>
        <div className="text-right border-l border-gray-200 pl-12">
          <div className="text-3xl font-bold mb-2 uppercase tracking-tighter">Quote</div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between gap-8">
              <span className="text-gray-400">Number:</span>
              <span className="font-medium">{data.number}</span>
            </div>
            <div className="flex justify-between gap-8">
              <span className="text-gray-400">Date:</span>
              <span className="font-medium">{data.date}</span>
            </div>
            <div className="flex justify-between gap-8 font-bold">
              <span className="text-gray-400">Due Date:</span>
              <span>{data.dueDate}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-grow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="py-3 px-4 border border-gray-200 font-bold text-sm uppercase">Item Description</th>
              <th className="py-3 px-4 border border-gray-200 font-bold text-sm uppercase text-right w-24">Qty</th>
              <th className="py-3 px-4 border border-gray-200 font-bold text-sm uppercase text-right w-32">Unit Price</th>
              <th className="py-3 px-4 border border-gray-200 font-bold text-sm uppercase text-right w-32">Total</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item) => (
              <tr key={item.id}>
                <td className="py-4 px-4 border border-gray-200">{item.description}</td>
                <td className="py-4 px-4 border border-gray-200 text-right">{item.quantity}</td>
                <td className="py-4 px-4 border border-gray-200 text-right">
                  ${item.unitPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="py-4 px-4 border border-gray-200 text-right font-bold">
                  ${(item.quantity * item.unitPrice).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex justify-end">
        <table className="w-64 border-collapse">
          <tbody>
            <tr>
              <td className="py-2 px-4 text-gray-500 border border-gray-200">Subtotal</td>
              <td className="py-2 px-4 text-right border border-gray-200">
                ${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
            <tr>
              <td className="py-2 px-4 text-gray-500 border border-gray-200">Tax ({(data.taxRate * 100).toFixed(0)}%)</td>
              <td className="py-2 px-4 text-right border border-gray-200">
                ${tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
            <tr className="bg-gray-900 text-white font-bold">
              <td className="py-3 px-4 uppercase tracking-wider">Total Amount</td>
              <td className="py-3 px-4 text-right">
                ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {data.notes && (
        <div className="mt-12">
          <h3 className="font-bold border-b border-gray-200 mb-2 pb-1">Notes & Payment Instructions</h3>
          <p className="text-sm text-gray-600 leading-relaxed italic">{data.notes}</p>
        </div>
      )}

      <div className="mt-auto pt-12 text-center text-xs text-gray-400">
        Thank you for your business.
      </div>
    </div>
  );
};
