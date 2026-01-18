import { X, Bell, CheckCheck, Trash2, MessageCircle, TrendingUp, Star } from 'lucide-react';

interface Notification {
  id: number;
  text: string;
  time: string;
  unread: boolean;
  type: 'update' | 'message' | 'performance' | 'alert';
}

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onMarkAllRead: () => void;
  onMarkRead: (id: number) => void;
  onDelete: (id: number) => void;
}

export function NotificationsModal({ 
  isOpen, 
  onClose, 
  notifications, 
  onMarkAllRead, 
  onMarkRead,
  onDelete 
}: NotificationsModalProps) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => n.unread).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'message':
        return <MessageCircle className="w-5 h-5 text-blue-400" />;
      case 'performance':
        return <TrendingUp className="w-5 h-5 text-green-400" />;
      case 'alert':
        return <Star className="w-5 h-5 text-yellow-400" />;
      default:
        return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  const getNotificationBg = (type: string) => {
    switch (type) {
      case 'message':
        return 'bg-blue-500/10';
      case 'performance':
        return 'bg-green-500/10';
      case 'alert':
        return 'bg-yellow-500/10';
      default:
        return 'bg-slate-700';
    }
  };

  return (
    <>
      {/* Backdrop with blur */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100000]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-[100001] p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Notifications</h2>
                <p className="text-sm text-slate-400">
                  {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={onMarkAllRead}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
                >
                  <CheckCheck className="w-4 h-4" />
                  Mark all read
                </button>
              )}
              <button
                onClick={onClose}
                className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-slate-300" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(80vh-88px)]">
            {notifications.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Bell className="w-10 h-10 text-slate-600" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No notifications yet</h3>
                <p className="text-slate-400 max-w-md mx-auto">
                  You'll receive notifications about advisor updates, new signals, and important alerts here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-700">
                {notifications.map(notification => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-slate-800/50 transition-all group ${
                      notification.unread ? 'bg-slate-800/30' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={`w-10 h-10 ${getNotificationBg(notification.type)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        {getNotificationIcon(notification.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-sm ${notification.unread ? 'text-white font-medium' : 'text-slate-300'}`}>
                            {notification.text}
                          </p>
                          <div className="flex items-center gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                            {notification.unread && (
                              <button
                                onClick={() => onMarkRead(notification.id)}
                                className="w-7 h-7 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center transition-colors"
                                title="Mark as read"
                              >
                                <CheckCheck className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => onDelete(notification.id)}
                              className="w-7 h-7 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-lg flex items-center justify-center transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-slate-500">{notification.time}</p>
                          {notification.unread && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
