import { BookmarkType } from '../context/DataContext';

export const BOOKMARK_META: Record<BookmarkType, { label: string; icon: string; color: string }> = {
  important: { label: 'Important', icon: 'star', color: '#F59E0B' },
  revise: { label: 'Revise later', icon: 'flag', color: '#0284C7' },
  doubt: { label: 'Doubt', icon: 'help-circle', color: '#EA5E3B' },
};
export const BOOKMARK_TYPES: BookmarkType[] = ['important', 'revise', 'doubt'];
