import { Complaint, categoryConfig, statusConfig } from "@/lib/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, ThumbsUp, AlertTriangle, Clock } from "lucide-react";

interface ComplaintCardProps {
  complaint: Complaint;
}

const ComplaintCard = ({ complaint }: ComplaintCardProps) => {
  const category = categoryConfig[complaint.category];
  const status = statusConfig[complaint.status];

  return (
    <Card className="glass-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{category.icon}</span>
            <div>
              <h3 className="font-semibold text-foreground leading-tight">{complaint.title}</h3>
              <div className="flex items-center gap-1 text-muted-foreground text-sm mt-0.5">
                <MapPin className="h-3 w-3" />
                {complaint.location}
              </div>
            </div>
          </div>
          {complaint.priority === "high" && (
            <Badge variant="destructive" className="gap-1 shrink-0">
              <AlertTriangle className="h-3 w-3" />
              Urgent
            </Badge>
          )}
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{complaint.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={category.color}>
              {category.label}
            </Badge>
            <Badge variant="outline" className={status.color}>
              {status.label}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {complaint.createdAt}
            </span>
            <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-primary">
              <ThumbsUp className="h-3.5 w-3.5" />
              {complaint.upvotes}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ComplaintCard;
