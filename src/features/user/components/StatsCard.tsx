import { TrendingUp, TrendingDown, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface PaymentInfo {
  paid?: string;
  date?: string;
}

interface StatsCardProps {
  title: string;
  value?: string;
  subtitle?: string;
  status?: string;
  paymentInfo?: PaymentInfo;
}

const StatsCard = ({ title, value, subtitle, status, paymentInfo }: StatsCardProps) => {
  const getStatusInfo = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'paid':
        return { color: 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400', icon: <CheckCircle size={14} /> };
      case 'pending':
        return { color: 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400', icon: <AlertCircle size={14} /> };
      case 'providing':
        return { color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400', icon: <Clock size={14} /> };
      default:
        return { color: 'text-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-gray-400', icon: null };
    }
  };

  const statusStyle = getStatusInfo(status);

  return (
    <div className="glass-panel rounded-2xl p-6 flex-1 min-w-[240px] relative overflow-hidden group hover:border-brand-500/30 transition-all duration-300">
       {/* Background decoration on hover */}
       <div className="absolute -right-6 -top-6 w-24 h-24 bg-brand-500/5 rounded-full blur-2xl group-hover:bg-brand-500/10 transition-colors duration-500" />

       <div className="relative z-10">
          <div className="flex justify-between items-start mb-3">
             <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium tracking-wide uppercase">{title}</h3>
             {status && (
               <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle.color}`}>
                  {statusStyle.icon}
                  {status}
               </span>
             )}
          </div>

          <div className="flex items-baseline gap-2 mb-1">
             <div className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">{value || '--'}</div>
             {/* Simple simulation of trend */}
             {value && value.includes('kWh') && (
                <span className="text-xs font-medium text-red-500 flex items-center bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded">
                    <TrendingUp size={12} className="mr-0.5" /> +2.4%
                </span>
             )}
          </div>

          {subtitle && (
            <div className="text-gray-400 dark:text-gray-500 text-xs font-medium mt-1">
               {subtitle}
            </div>
          )}

          {paymentInfo && (
            <div className="mt-4 pt-3 border-t border-dashed border-gray-200 dark:border-gray-700">
               {paymentInfo.paid && (
                 <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 text-sm font-medium">
                    <CheckCircle size={14} />
                    {paymentInfo.paid}
                 </div>
               )}
            </div>
          )}
       </div>
    </div>
  );
};

export default StatsCard;
