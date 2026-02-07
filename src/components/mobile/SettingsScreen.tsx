import { Card } from "../ui/card";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Bell, RefreshCw, Shield, Globe, Info, ChevronRight, Vibrate, Wifi, LogOut, User } from "lucide-react";
import logo from "figma:asset/5ac9eeee598dd26d74dfe02224a9c9d359f18303.png";

interface SettingsScreenProps {
  onLogout: () => void;
}

export function SettingsScreen({ onLogout }: SettingsScreenProps) {
  return (
    <div className="space-y-5">
      {/* Header Card */}
      <Card className="bg-gradient-to-br from-[#2d7a3e] to-[#236630] text-white p-5 border-0 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white mb-1">App Settings</h3>
            <p className="text-sm text-green-100">Manage your preferences</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <img src={logo} alt="Logo" className="w-8 h-8" />
          </div>
        </div>
      </Card>

      {/* Sensor Settings */}
      <div>
        <h3 className="font-semibold mb-3 px-1">Sensor Settings</h3>
        <Card className="divide-y">
          <div className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <Label className="font-medium">Auto Refresh</Label>
                  <p className="text-xs text-muted-foreground">Update sensor data automatically</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <Label className="font-medium">Real-time Sync</Label>
                  <p className="text-xs text-muted-foreground">Sync data with cloud storage</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>
      </div>

      {/* Notifications */}
      <div>
        <h3 className="font-semibold mb-3 px-1">Notifications</h3>
        <Card className="divide-y">
          <div className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#f97316]" />
                </div>
                <div>
                  <Label className="font-medium">Push Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive sensor alerts</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Vibrate className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <Label className="font-medium">Vibration</Label>
                  <p className="text-xs text-muted-foreground">Haptic feedback on alerts</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>

          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center">
                <Bell className="w-5 h-5 text-pink-600" />
              </div>
              <div className="text-left">
                <p className="font-medium">Alert Preferences</p>
                <p className="text-xs text-muted-foreground">Customize notification types</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </Card>
      </div>

      {/* General Settings */}
      <div>
        <h3 className="font-semibold mb-3 px-1">General</h3>
        <Card className="divide-y">
          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
                <Globe className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="font-medium">Language</p>
                <p className="text-xs text-muted-foreground">English (US)</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#2d7a3e]" />
              </div>
              <div className="text-left">
                <p className="font-medium">Privacy & Security</p>
                <p className="text-xs text-muted-foreground">Manage your data</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </Card>
      </div>

      {/* About */}
      <div>
        <h3 className="font-semibold mb-3 px-1">About</h3>
        <Card className="divide-y">
          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
                <Info className="w-5 h-5 text-gray-600" />
              </div>
              <div className="text-left">
                <p className="font-medium">Help & Support</p>
                <p className="text-xs text-muted-foreground">Get assistance</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <div className="p-5">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Organization" className="w-11 h-11 rounded-xl" />
              <div>
                <p className="font-medium">City Agriculture Office</p>
                <p className="text-xs text-muted-foreground">San Pedro, Laguna</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Version Info */}
      <Card className="p-4 bg-gray-50 text-center">
        <p className="text-xs text-muted-foreground mb-1">Plant Health Monitor</p>
        <p className="text-xs text-muted-foreground">Version 1.0.0</p>
      </Card>

      {/* Logout Button */}
      <Button 
        variant="outline"
        className="w-full h-auto p-5 border-2 border-red-200 hover:bg-red-50 transition-colors justify-start" 
        onClick={onLogout}
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-red-100 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-red-600" />
          </div>
          <div className="text-left">
            <p className="font-medium text-red-600">Sign Out</p>
            <p className="text-xs text-muted-foreground font-normal">Log out of your account</p>
          </div>
        </div>
      </Button>
    </div>
  );
}