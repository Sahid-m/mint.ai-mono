import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Logo } from '../icons/logo';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { useApp } from '@/contexts/app-provider';

export function MessageBubble({ message }: { message: Message }) {
  const { user } = useApp();
  const isUser = message.role === 'user';
  
  const initial = user?.email ? user.email[0].toUpperCase() : 'U';

  return (
    <div
      className={cn(
        'flex items-start gap-3 w-full animate-in fade-in duration-300',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      <Avatar className="size-8 shrink-0">
        {isUser ? (
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-bold">{initial}</AvatarFallback>
        ) : (
            <AvatarFallback className="bg-background p-1.5"><Logo className="text-primary" /></AvatarFallback>
        )}
      </Avatar>
      
      <div className={cn('max-w-[75%] space-y-1', isUser ? 'text-right' : 'text-left')}>
        <div
          className={cn(
            'p-3 rounded-2xl text-sm leading-relaxed',
            isUser
              ? 'bg-primary text-primary-foreground rounded-br-lg'
              : 'bg-secondary text-secondary-foreground rounded-bl-lg'
          )}
        >
          <p>{message.content}</p>
        </div>
        <p className="text-xs text-muted-foreground px-2">{message.timestamp}</p>
      </div>
    </div>
  );
}
