import {
  AppWindow,
  ArrowUpRight,
  BellRing,
  CalendarDays,
  Command,
  ListFilter,
  Menu as MenuIcon,
  SlidersHorizontal,
  MessageSquare,
  MessageSquareMore,
  ChevronsRight,
  ChevronsUpDown,
  CircleUser,
  Ellipsis,
  Gauge,
  LayoutGrid,
  Layers,
  Minus,
  MousePointerClick,
  PanelTop,
  Rows3,
  Shapes,
  SquareCheck,
  Table,
  Tag,
  TextCursorInput,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

/** Diagonal arrow used on every link/button. Slides on hover via `.arrow-icon` CSS. */
export function Arrow({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <ArrowUpRight
      aria-hidden="true"
      size={size}
      strokeWidth={1.75}
      className={`arrow-icon ${className}`}
    />
  );
}

const componentIcons: Record<string, LucideIcon> = {
  "Text input": TextCursorInput,
  Select: ChevronsUpDown,
  Checkbox: SquareCheck,
  Button: MousePointerClick,
  "Icon button": Shapes,
  "Button group": Rows3,
  Stack: Layers,
  Grid: LayoutGrid,
  Divider: Minus,
  Alert: TriangleAlert,
  Toast: BellRing,
  Progress: Gauge,
  Tabs: PanelTop,
  Breadcrumb: ChevronsRight,
  Pagination: Ellipsis,
  Table: Table,
  Avatar: CircleUser,
  Badge: Tag,
  Combobox: ListFilter,
  Tooltip: MessageSquare,
  Popover: MessageSquareMore,
  Menu: MenuIcon,
  Dialog: AppWindow,
  Calendar: CalendarDays,
  Command: Command,
  Slider: SlidersHorizontal,
};

/** Line icon for a component name in the catalog lists. */
export function ComponentIcon({ name }: { name: string }) {
  const Icon = componentIcons[name] ?? Shapes;
  return <Icon aria-hidden="true" size={16} strokeWidth={1.6} />;
}
