import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';

interface EmptyStateProps {
  title?: string;
  message?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode | {
    label: string;
    onClick: () => void;
  };
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No data',
  message,
  description,
  icon,
  action,
}) => {
  const displayMessage = message || description || 'No items found';

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="rounded-full bg-gray-100 p-4 mb-4">
        {icon || <Inbox className="w-8 h-8 text-gray-400" />}
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-4">{displayMessage}</p>
      {action && (
        typeof action === 'object' && 'label' in action ? (
          <Button variant="primary" onClick={action.onClick}>
            {action.label}
          </Button>
        ) : (
          action
        )
      )}
    </div>
  );
};

export default EmptyState;
