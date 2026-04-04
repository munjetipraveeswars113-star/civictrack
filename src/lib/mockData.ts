export type ComplaintStatus = "submitted" | "in_progress" | "resolved";
export type ComplaintCategory = "road" | "electricity" | "water" | "sanitation";

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  status: ComplaintStatus;
  location: string;
  upvotes: number;
  createdAt: string;
  image?: string;
  priority: "low" | "medium" | "high";
}

export const categoryConfig: Record<ComplaintCategory, { label: string; icon: string; color: string }> = {
  road: { label: "Road / Pothole", icon: "🛣️", color: "bg-amber-100 text-amber-800" },
  electricity: { label: "Electricity", icon: "💡", color: "bg-yellow-100 text-yellow-800" },
  water: { label: "Water Leakage", icon: "🚰", color: "bg-blue-100 text-blue-800" },
  sanitation: { label: "Sanitation", icon: "🗑️", color: "bg-green-100 text-green-800" },
};

export const statusConfig: Record<ComplaintStatus, { label: string; color: string }> = {
  submitted: { label: "Submitted", color: "bg-accent/20 text-accent" },
  in_progress: { label: "In Progress", color: "bg-primary/20 text-primary" },
  resolved: { label: "Resolved", color: "bg-success/20 text-success" },
};

export const mockComplaints: Complaint[] = [
  {
    id: "1",
    title: "Large pothole on MG Road",
    description: "A dangerous pothole near the central junction causing accidents. Multiple vehicles have been damaged.",
    category: "road",
    status: "in_progress",
    location: "MG Road, Sector 12",
    upvotes: 47,
    createdAt: "2026-03-28",
    priority: "high",
  },
  {
    id: "2",
    title: "Street light not working",
    description: "The street light at Block C has been off for 2 weeks. Area is very dark and unsafe at night.",
    category: "electricity",
    status: "submitted",
    location: "Block C, Nehru Nagar",
    upvotes: 23,
    createdAt: "2026-03-30",
    priority: "medium",
  },
  {
    id: "3",
    title: "Garbage overflow at market",
    description: "The garbage bin near the vegetable market has been overflowing for days. Causing health hazard.",
    category: "sanitation",
    status: "resolved",
    location: "Main Market, Sector 5",
    upvotes: 65,
    createdAt: "2026-03-15",
    priority: "medium",
  },
  {
    id: "4",
    title: "Water pipe burst on Highway",
    description: "Major water leakage from a burst pipe flooding the road. Water wastage is significant.",
    category: "water",
    status: "submitted",
    location: "NH-48, Near Toll Plaza",
    upvotes: 89,
    createdAt: "2026-04-01",
    priority: "high",
  },
  {
    id: "5",
    title: "Broken road near school",
    description: "The road near Government School has multiple cracks making it difficult for children to walk.",
    category: "road",
    status: "in_progress",
    location: "School Road, Ward 7",
    upvotes: 34,
    createdAt: "2026-03-25",
    priority: "medium",
  },
  {
    id: "6",
    title: "Open drain causing smell",
    description: "An open drain has been left uncovered for weeks. The smell is unbearable for residents.",
    category: "sanitation",
    status: "submitted",
    location: "Gandhi Chowk, Ward 3",
    upvotes: 41,
    createdAt: "2026-04-02",
    priority: "high",
  },
];

export const dashboardStats = {
  total: 1247,
  resolved: 892,
  pending: 243,
  inProgress: 112,
  avgResolutionDays: 4.2,
  resolutionRate: 71.5,
};
