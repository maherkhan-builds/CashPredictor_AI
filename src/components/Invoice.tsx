import { UploadCloud, Clock, DollarSign, FileText, PlusCircle } from 'lucide-react';
import { Invoice as InvoiceType } from '../types';

const mockInvoices: InvoiceType[] = [
  { id: 'INV001', client: 'Acme Corp', amount: 2500, dueDate: '2026-07-15', status: 'paid' },
  { id: 'INV002', client: 'Globex Inc', amount: 1800, dueDate: '2026-07-20', status: 'pending' },
  { id: 'INV003', client: 'Soylent Corp', amount: 3200, dueDate: '2026-06-30', status: 'overdue' },
  { id: 'INV004', client: 'Initech', amount: 1200, dueDate: '2026-08-05', status: 'pending' },
];

export default function Invoice() {
  const overdueInvoices = mockInvoices.filter(inv => inv.status === 'overdue').length;
  const pendingInvoices = mockInvoices.filter(inv => inv.status === 'pending').length;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-display font-bold text-[--color-emerald-deep]">Invoice Management</h1>
      <p className="mt-2 text-gray-700">Upload, sync, and track your invoices.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {/* Upload/Sync Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center">
          <UploadCloud className="text-[--color-blue-royal]" size={48} />
          <h2 className="text-xl font-display font-semibold text-gray-800 mt-4">Upload or Sync Invoices</h2>
          <p className="text-sm text-gray-500 mt-2">Connect your accounting software or upload PDFs.</p>
          <button className="mt-6 bg-[--color-blue-royal] text-white py-2 px-4 rounded-xl hover:bg-opacity-90 transition-opacity">
            Connect / Upload
          </button>
        </div>

        {/* Overdue Invoices Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center">
          <Clock className="text-[--color-amber-warm]" size={48} />
          <h2 className="text-xl font-display font-semibold text-gray-800 mt-4">Overdue Invoices</h2>
          <p className="text-5xl font-bold text-[--color-amber-warm] mt-2">{overdueInvoices}</p>
          <p className="text-sm text-gray-500 mt-2">Action required for these payments.</p>
        </div>

        {/* Pending Invoices Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center">
          <DollarSign className="text-[--color-mint-soft]" size={48} />
          <h2 className="text-xl font-display font-semibold text-gray-800 mt-4">Pending Payments</h2>
          <p className="text-5xl font-bold text-[--color-mint-soft] mt-2">{pendingInvoices}</p>
          <p className="text-sm text-gray-500 mt-2">Payments expected soon.</p>
        </div>
      </div>

      {/* Invoice List */}
      <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-display font-semibold text-gray-800">Recent Invoices</h2>
          <button className="flex items-center space-x-2 text-[--color-emerald-deep] hover:text-[--color-mint-soft] transition-colors">
            <PlusCircle size={20} />
            <span>Add Manual Invoice</span>
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-1">A detailed list of your income sources.</p>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[--color-off-white]">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockInvoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{invoice.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{invoice.client}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${invoice.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                        ${invoice.status === 'paid' ? 'bg-green-100 text-green-800'
                        : invoice.status === 'pending' ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'}`}
                    >
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
