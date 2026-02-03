
interface WelcomeCardProps {
  userEmail: string;
  currentDate: string;
  location: string;
  lastSyncedTime: string;
  dataSource: string;
}

const WelcomeCard = ({ userEmail, currentDate, location, lastSyncedTime, dataSource }: WelcomeCardProps) => {
  return (
    <div className="relative overflow-hidden rounded-3xl p-8 mb-6 text-white shadow-2xl transition-all duration-300 hover:shadow-brand-500/20 group">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-teal-600 dark:from-brand-800 dark:to-teal-900 z-0 text-white" />
      
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl" />

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2">Welcome back, {userEmail.split('@')[0]}! 👋</h2>
          <p className="text-brand-50 opacity-90 text-sm md:text-base max-w-lg">
             Here's what's happening with your energy consumption today. You are efficiently managing your usage in {location}.
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 min-w-[200px]">
           <div className="text-xs font-semibold uppercase tracking-wider text-brand-100 mb-1">System Status</div>
           <div className="flex items-center gap-2 mb-2">
              <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
              <span className="text-sm font-medium">Online & Synced</span>
           </div>
           <div className="text-xs text-brand-100/80">
              Last update: {lastSyncedTime}
           </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;
