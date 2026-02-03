
interface QuickAction {
  label: string;
  icon?: string;
  onClick?: () => void;
}

interface QuickActionsProps {
  actions: QuickAction[];
}

const QuickActions = ({ actions }: QuickActionsProps) => {
  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className="group flex flex-col items-center justify-center p-6 
              bg-gray-50/50 dark:bg-gray-800/30 
              border border-gray-200 dark:border-gray-700
              rounded-2xl cursor-pointer 
              transition-all duration-300 
              hover:bg-brand-500 hover:text-white hover:border-brand-500 
              hover:shadow-lg hover:shadow-brand-500/20 hover:-translate-y-1"
          >
            <span className="text-3xl mb-3 transform group-hover:scale-110 transition-transform duration-300">{action.icon}</span>
            <span className="text-sm font-medium text-center">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
