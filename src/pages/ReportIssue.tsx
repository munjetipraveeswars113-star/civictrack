import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, MapPin, Send, Sparkles, Upload } from "lucide-react";
import { categoryConfig, ComplaintCategory } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

const ReportIssue = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<ComplaintCategory | "">("");
  const [location, setLocation] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [detecting, setDetecting] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);

      // Simulate AI detection
      setDetecting(true);
      setTimeout(() => {
        const categories: ComplaintCategory[] = ["road", "electricity", "water", "sanitation"];
        const detected = categories[Math.floor(Math.random() * categories.length)];
        setCategory(detected);
        setDetecting(false);
        toast({
          title: "🤖 AI Detection",
          description: `Auto-detected category: ${categoryConfig[detected].label}`,
        });
      }, 1500);
    }
  };

  const handleDetectLocation = () => {
    setLocation("Detecting...");
    setTimeout(() => {
      setLocation("Sector 12, MG Road, Near Central Junction");
      toast({ title: "📍 Location Detected", description: "GPS location captured successfully." });
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !category || !location) {
      toast({ title: "Missing fields", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    toast({ title: "✅ Complaint Submitted!", description: "Your issue has been reported. Track it in real-time." });
    setTimeout(() => navigate("/complaints"), 1000);
  };

  return (
    <div className="container max-w-2xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Report an Issue</h1>
        <p className="text-muted-foreground mt-1">Help us improve your city. AI will auto-categorize your complaint.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Camera className="h-5 w-5 text-primary" />
              Upload Photo / Video
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Image Upload */}
            <div>
              <label
                htmlFor="image-upload"
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="h-full object-cover rounded-lg" />
                ) : (
                  <div className="text-center">
                    <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground mt-1">JPG, PNG, MP4 up to 10MB</p>
                  </div>
                )}
                <input id="image-upload" type="file" accept="image/*,video/*" className="hidden" onChange={handleImageUpload} />
              </label>
              {detecting && (
                <div className="flex items-center gap-2 mt-3 text-sm text-primary animate-pulse">
                  <Sparkles className="h-4 w-4" />
                  AI is analyzing your image...
                </div>
              )}
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Issue Title *</Label>
              <Input id="title" placeholder="e.g., Large pothole on MG Road" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea id="description" placeholder="Describe the issue in detail..." rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label>
                Category *
                {detecting && <span className="text-primary text-xs ml-2">(AI detecting...)</span>}
              </Label>
              <Select value={category} onValueChange={(v) => setCategory(v as ComplaintCategory)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select or let AI detect" />
                </SelectTrigger>
                <SelectContent>
                  {(Object.entries(categoryConfig) as [ComplaintCategory, typeof categoryConfig.road][]).map(([key, config]) => (
                    <SelectItem key={key} value={key}>
                      {config.icon} {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <div className="flex gap-2">
                <Input id="location" placeholder="Enter location or detect via GPS" value={location} onChange={(e) => setLocation(e.target.value)} className="flex-1" />
                <Button type="button" variant="outline" onClick={handleDetectLocation} className="gap-1 shrink-0">
                  <MapPin className="h-4 w-4" />
                  Detect
                </Button>
              </div>
            </div>

            {/* Submit */}
            <Button type="submit" size="lg" className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
              <Send className="h-4 w-4" />
              Submit Complaint
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default ReportIssue;
