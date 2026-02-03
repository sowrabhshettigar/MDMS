
const Alerts = () => {
    const notifications = [
        { id: 1, title: 'Bill Generated', message: 'Your electricity bill for Sep 2025 is generated.', date: '2025-10-01', type: 'info' },
        { id: 2, title: 'Payment Reminder', message: 'Your bill payment is due tomorrow.', date: '2025-10-11', type: 'warning' },
        { id: 3, title: 'Maintenance Alert', message: 'Scheduled maintenance on 15 Oct from 10 AM to 2 PM.', date: '2025-10-10', type: 'alert' }
    ];

    const getIcon = (type: string) => {
        switch(type) {
            case 'info': return 'ℹ️';
            case 'warning': return '⚠️';
            case 'alert': return '🚨';
            default: return '📢';
        }
    };

    return (
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6 dark:text-white transition-colors duration-300">
          <h1 className="text-2xl font-bold mb-2">Alerts & Notifications</h1>
          <p className="text-gray-600 dark:text-gray-300">Stay updated with important announcements</p>
        </div>
        
        <div className="space-y-4">
            {notifications.map(note => (
                <div key={note.id} className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex items-start gap-4 transition-colors duration-300">
                    <div className="text-2xl">{getIcon(note.type)}</div>
                    <div>
                        <h3 className="font-semibold text-gray-800 dark:text-white">{note.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{note.message}</p>
                        <span className="text-xs text-gray-500 dark:text-gray-400 mt-2 block">{note.date}</span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    );
  };
  
  export default Alerts;
