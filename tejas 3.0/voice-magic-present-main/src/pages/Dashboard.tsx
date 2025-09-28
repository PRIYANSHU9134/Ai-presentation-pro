import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { 
  Upload, 
  FileText, 
  Mic, 
  User, 
  HelpCircle, 
  History,
  Settings,
  Play,
  FolderOpen
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: Upload,
      title: "Presentation Upload",
      description: "Easily upload your PowerPoint files (.ppt, .pptx) directly from your device or Google Drive.",
      action: "Upload Files",
      variant: "gradient" as const
    },
    {
      icon: History,
      title: "Recent Presentations",
      description: "Quickly access, review, and manage your recent PowerPoint files and presentation history.",
      action: "View Recent",
      variant: "outline" as const
    },
    {
      icon: Mic,
      title: "Voice Assistant Tools",
      description: "Launch voice commands, control your slides, and interact with AI-powered presentation features.",
      action: "Start Voice Control",
      variant: "gradient" as const
    },
    {
      icon: User,
      title: "User Profile",
      description: "View and edit your profile information, manage settings, and update preferences.",
      action: "Manage Profile",
      variant: "outline" as const
    },
    {
      icon: HelpCircle,
      title: "Support and Resources",
      description: "Access help articles, FAQs, video tutorials, and contact support—all within a few clicks.",
      action: "Get Help",
      variant: "outline" as const
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500">
              <Mic className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Welcome to PresentAI Pro
              </h1>
              <p className="text-white/60">
                Hello {user?.user_metadata?.display_name || user?.email}, ready to revolutionize your presentations?
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="glass-card border-white/10">
            <CardContent className="p-6 text-center">
              <Play className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Quick Start</h3>
              <p className="text-white/60 text-sm mb-4">Jump right into presenting</p>
              <Button variant="gradient" className="w-full">
                Start Presenting
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6 text-center">
              <FolderOpen className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Browse Files</h3>
              <p className="text-white/60 text-sm mb-4">Access your presentations</p>
              <Button variant="outline" className="w-full bg-white/5 border-white/10 text-white hover:bg-white/10">
                Open Files
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6 text-center">
              <Settings className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Settings</h3>
              <p className="text-white/60 text-sm mb-4">Customize your experience</p>
              <Button variant="outline" className="w-full bg-white/5 border-white/10 text-white hover:bg-white/10">
                Configure
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Features */}
        <div className="grid lg:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="glass-card border-white/10">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/20">
                      <IconComponent className="h-6 w-6 text-purple-400" />
                    </div>
                    <div>
                      <CardTitle className="text-white">{feature.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/60 mb-4">
                    {feature.description}
                  </CardDescription>
                  <Button 
                    variant={feature.variant}
                    className={feature.variant === "outline" ? "bg-white/5 border-white/10 text-white hover:bg-white/10" : ""}
                  >
                    {feature.action}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Info */}
        <div className="mt-8 text-center">
          <p className="text-white/40 text-sm">
            Your personalized dashboard with instant access to all PresentAI Pro tools and features
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;