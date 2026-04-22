import { cn } from "@/lib/utils";
import { Badge } from "./badge";

type StatusType = "confirmed" | "pending" | "partial" | "completed" | "cancelled" | "draft";

const statusStyles: Record<StatusType, string> = {
  confirmed: "badge-success",
  completed: "badge-success",
  pending: "badge-warning",
  partial: "badge-info",
  draft: "bg-muted text-muted-foreground border-border",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

const statusLabels: Record<StatusType, string> = {
  confirmed: "Confirmed",
  completed: "Completed",
  pending: "Pending",
  partial: "Partial",
  draft: "Draft",
  cancelled: "Cancelled",
};

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("text-[11px] font-semibold", statusStyles[status], className)}>
      {statusLabels[status]}
    </Badge>
  );
}
