import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StatsCard from "@/components/StatsCard";
import { dashboardStats, mockComplaints, categoryConfig } from "@/lib/mockData";
import { FileText, CheckCircle, Clock, TrendingUp, AlertTriangle, BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const categoryData = [
  { name: "Road", count: 412, fill: "hsl(35, 95%, 55%)" },
  { name: "Electricity", count: 287, fill: "hsl(50, 85%, 50%)" },
  { name: "Water", count: 298, fill: "hsl(200, 70%, 50%)" },
  { name: "Sanitation", count: 250, fill: "hsl(145, 65%, 38%)" },
];

const monthlyData = [
  { month: "Oct", complaints: 145, resolved: 98 },
  { month: "Nov", complaints: 178, resolved: 134 },
  { month: "Dec", complaints: 156, resolved: 142 },
  { month: "Jan", complaints: 210, resolved: 167 },
  { month: "Feb", complaints: 234, resolved: 198 },
  { month: "Mar", complaints: 324, resolved: 253 },
];

const Dashboard = () => {
  const recentHigh = mockComplaints.filter((c) => c.priority === "high");

  return (
    <div className="container max-w-6xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-3xl font-bold text-foreground">Transparency Dashboard</h1>
          <Badge variant="outline" className="bg-success/10 text-success border-success/30">Live</Badge>
        </div>
        <p className="text-muted-foreground">Public overview of civic complaint resolution. Updated in real-time.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Complaints" value={dashboardStats.total.toLocaleString()} icon={FileText} trend="+12% this month" />
        <StatsCard title="Resolved" value={dashboardStats.resolved.toLocaleString()} icon={CheckCircle} subtitle={`${dashboardStats.resolutionRate}% rate`} />
        <StatsCard title="In Progress" value={dashboardStats.inProgress} icon={Clock} />
        <StatsCard title="Avg Resolution" value={`${dashboardStats.avgResolutionDays} days`} icon={TrendingUp} trend="↓ 0.8 days" />
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <BarChart3 className="h-5 w-5 text-primary" />
              Monthly Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyData}>
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="complaints" fill="hsl(180, 70%, 30%)" radius={[4, 4, 0, 0]} name="Reported" />
                <Bar dataKey="resolved" fill="hsl(145, 65%, 38%)" radius={[4, 4, 0, 0]} name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">By Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={categoryData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* High Priority */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            High Priority Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentHigh.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{categoryConfig[c.category].icon}</span>
                  <div>
                    <p className="font-medium text-foreground text-sm">{c.title}</p>
                    <p className="text-xs text-muted-foreground">{c.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="destructive" className="text-xs">Urgent</Badge>
                  <span className="text-xs text-muted-foreground">{c.upvotes} upvotes</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
