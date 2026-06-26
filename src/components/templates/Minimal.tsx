import React from 'react';
import { DocumentData } from '../../types/document';

interface Props {
  data: DocumentData;
}

export const MinimalTemplate: React.FC<Props> = ({ data }) => {
  const subtotal = data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const tax = subtotal * data.taxRate;
  const total = subtotal + tax;

  return (
    <div className="bg-white p-12 md:p-20 shadow-sm min-h-[1056px] flex flex-col font-sans text-neutral-900">
      <div className="flex justify-between items-start mb-24">
        <div className="text-sm space-y-4">
          <div>
            <div className="font-bold text-lg mb-1">{data.sender.name}</div>
            <div className="text-neutral-500 max-w-xs">{data.sender.address}</div>
          </div>
          <div className="text-neutral-500">
            <div>{data.sender.email}</div>
            <div>{data.sender.phone}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold tracking-widest uppercase text-neutral-400 mb-8">Quote / #{data.number}</div>
          <div className="text-sm space-y-1">
            <div className="flex justify-between gap-12">
              <span className="text-neutral-400">Issued</span>
              <span>{data.date}</span>
            </div>
            <div className="flex justify-between gap-12">
              <span className="text-neutral-400">Due</span>
              <span>{data.dueDate}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-24">
        <div className="text-sm font-bold tracking-widest uppercase text-neutral-400 mb-4">Recipient</div>
        <div className="text-2xl font-medium mb-1">{data.client.name}</div>
        <div className="text-neutral-500 max-w-sm">{data.client.address}</div>
      </div>

      <div className="flex-grow">
        <div className="grid grid-cols-12 gap-4 pb-4 border-b border-neutral-100 text-[10px] font-bold tracking-widest uppercase text-neutral-400">
          <div className="col-span-6">Description</div>
          <div className="col-span-2 text-right">Quantity</div>
          <div className="col-span-2 text-right">Unit Price</div>
          <div className="col-span-2 text-right">Amount</div>
        </div>
        <div className="divide-y divide-neutral-100">
          {data.items.map((item) => (
            <div key={item.id} className="grid grid-cols-12 gap-4 py-6 text-sm items-center">
              <div className="col-span-6 font-medium">{item.description}</div>
              <div className="col-span-2 text-right text-neutral-500">{item.quantity}</div>
              <div className="col-span-2 text-right text-neutral-500">
                ${item.unitPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
              <div className="col-span-2 text-right font-medium">
                ${(item.quantity * item.unitPrice).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        <div className="w-64 space-y-4 pt-12">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Subtotal</span>
            <span>${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Tax</span>
            <span>${tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-xl font-bold pt-4 border-t border-neutral-900">
            <span>Total</span>
            <span>${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
      </div>

      {data.notes && (
        <div className="mt-24 text-sm max-w-lg">
          <p className="text-neutral-400 leading-relaxed">{data.notes}</p>
        </div>
      )}
    </div>
  );
};
