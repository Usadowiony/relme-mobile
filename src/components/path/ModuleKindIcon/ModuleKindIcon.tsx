import BookBookmark from 'lucide-react-native/icons/book-bookmark';
import GraduationCap from 'lucide-react-native/icons/graduation-cap';
import NotebookPen from 'lucide-react-native/icons/notebook-pen';
import type { ModuleKind } from '../../../types/paths.types';
import { ICON_STROKE } from './ModuleKindIcon.styles';

// Ikona typu modułu (decyzja autora 01.12.2026):
// lekcja = graduation-cap, wiedza = book-bookmark, ćwiczenie = notebook-pen.
const ICONS = {
  lesson: GraduationCap,
  knowledge: BookBookmark,
  exercise: NotebookPen,
} as const;

export function ModuleKindIcon({
  kind,
  size,
  color,
  strokeWidth = ICON_STROKE,
}: {
  kind: ModuleKind;
  size: number;
  color: string;
  strokeWidth?: number;
}) {
  const Icon = ICONS[kind] ?? GraduationCap;
  return <Icon size={size} color={color} strokeWidth={strokeWidth} />;
}
