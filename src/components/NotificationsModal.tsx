import React from 'react';
import { X, Bell, CheckCheck, PiggyBank, ArrowDownLeft, Sparkles } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    language,
  } = useFinance();

  const isFrench = language === 'fr';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-20 p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#0c0c0c] rounded-3xl max-w-md w-full p-5 space-y-4 shadow-2xl border border-white/10 max-h-[80vh] flex flex-col font-mono">
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Bell size={18} className="text-indigo-400" />
            <h3 className="font-mono text-sm uppercase tracking-wider font-semibold text-white">
              {isFrench ? 'Flux Notifications' : 'Notification Stream'}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={markAllNotificationsAsRead}
              className="text-[11px] font-mono uppercase text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {isFrench ? 'Tout marquer lu' : 'Mark all read'}
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-white/40 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Notifications list */}
        <div className="overflow-y-auto space-y-2 pr-1">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-3.5 rounded-2xl transition-all cursor-pointer flex gap-3 items-start border ${
                notif.read
                  ? 'bg-[#111111]/40 border-white/5 text-white/50 opacity-70'
                  : 'bg-[#111111] border-indigo-500/30 text-white shadow-[0_0_12px_rgba(99,102,241,0.15)]'
              }`}
            >
              <div
                className={`p-2 rounded-xl shrink-0 mt-0.5 border ${
                  notif.type === 'goal'
                    ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30'
                    : notif.type === 'budget'
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    : 'bg-white/10 text-white/80 border-white/10'
                }`}
              >
                {notif.type === 'goal' ? (
                  <PiggyBank size={15} />
                ) : notif.type === 'budget' ? (
                  <ArrowDownLeft size={15} />
                ) : (
                  <Sparkles size={15} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-1">
                  <h4 className={`text-xs uppercase font-mono font-bold ${notif.read ? 'text-white/70' : 'text-white'}`}>
                    {isFrench ? notif.titleFr : notif.titleEn}
                  </h4>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_6px_#6366f1] shrink-0 mt-1" />
                  )}
                </div>
                <p className="text-xs text-white/60 mt-1 leading-snug font-sans">
                  {isFrench ? notif.messageFr : notif.messageEn}
                </p>
                <span className="text-[10px] text-white/30 font-mono block mt-1.5">
                  {notif.date}
                </span>
              </div>
            </div>
          ))}

          {notifications.length === 0 && (
            <div className="p-8 text-center text-white/30 text-xs font-mono">
              {isFrench ? 'Aucune notification active.' : 'No active notifications.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
