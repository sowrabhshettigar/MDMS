

interface Bill {
  id: number;
  month: string;
  amount: number;
  dueDate: string;
  status: 'Pending' | 'Paid';
}

const Bills = () => {
  // Mock data - replace with actual API data
  const billsData: Bill[] = [
    { id: 1, month: 'Sep 2015', amount: 1230.0, dueDate: '12 Oct', status: 'Pending' },
    { id: 2, month: 'Aug 2015', amount: 1150.5, dueDate: '12 Sep', status: 'Paid' },
    { id: 3, month: 'Jul 2015', amount: 1345.75, dueDate: '12 Aug', status: 'Paid' },
    { id: 4, month: 'Jun 2015', amount: 1100.25, dueDate: '12 Jul', status: 'Paid' },
  ];

  const handleViewBill = (billId: number) => {
    console.log('View bill:', billId);
    // Implement view bill functionality
  };

  const handlePayBill = (billId: number) => {
    console.log('Pay bill:', billId);
    // Implement payment functionality
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'text-orange-500 bg-orange-50';
      case 'Paid':
        return 'text-green-500 bg-green-50';
      default:
        return 'text-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6 dark:text-white transition-colors duration-300">
        <h1 className="text-2xl font-bold mb-2">My Bills</h1>
        <p className="text-gray-600 dark:text-gray-300">Manage and pay your electricity bills</p>
      </div>

      {/* Bills Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-colors duration-300">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Month
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Amount (₹)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {billsData.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{bill.month}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">₹{bill.amount.toFixed(2)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{bill.dueDate}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(bill.status)}`}
                    >
                      {bill.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewBill(bill.id)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                      >
                        View
                      </button>
                      <span className="text-gray-300">/</span>
                      {bill.status === 'Pending' && (
                        <button
                          onClick={() => handlePayBill(bill.id)}
                          className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 font-medium"
                        >
                          Pay
                        </button>
                      )}
                      {bill.status === 'Paid' && <span className="text-gray-400 font-medium">Paid</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Information Note */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          <strong>Note:</strong> All bills are generated on the 1st of each month
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center transition-colors duration-300">
          <div className="text-2xl font-bold text-orange-600 mb-2">
            ₹
            {billsData
              .filter((bill) => bill.status === 'Pending')
              .reduce((sum, bill) => sum + bill.amount, 0)
              .toFixed(2)}
          </div>
          <div className="text-lg text-gray-800 dark:text-gray-200 font-medium">Total Pending</div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center transition-colors duration-300">
          <div className="text-2xl font-bold text-green-600 mb-2">
            {billsData.filter((bill) => bill.status === 'Paid').length}
          </div>
          <div className="text-lg text-gray-800 dark:text-gray-200 font-medium">Bills Paid</div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center transition-colors duration-300">
          <div className="text-2xl font-bold text-blue-600 mb-2">{billsData.length}</div>
          <div className="text-lg text-gray-800 dark:text-gray-200 font-medium">Total Bills</div>
        </div>
      </div>
    </div>
  );
};

export default Bills;
