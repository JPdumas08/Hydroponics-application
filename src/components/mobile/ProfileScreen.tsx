import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { User, Mail, Phone, MapPin, Calendar, Award, TrendingUp, Edit } from "lucide-react";
import logo from "figma:asset/5ac9eeee598dd26d74dfe02224a9c9d359f18303.png";

export function ProfileScreen() {
  return (
    <div className="space-y-4">
      {/* Profile Header */}
      <Card className="p-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2d7a3e] to-[#236630] flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#f97316] rounded-full flex items-center justify-center shadow-lg hover:bg-[#ea6a0a] transition-colors">
              <Edit className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
        
        <h2 className="font-semibold mb-1">John Dela Cruz</h2>
        <p className="text-sm text-muted-foreground mb-3">Agricultural Technician</p>
        
        <div className="flex items-center justify-center gap-2">
          <Badge className="bg-green-100 text-green-700">Premium Member</Badge>
          <Badge className="bg-orange-100 text-orange-700">Verified</Badge>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
            <Award className="w-5 h-5 text-[#2d7a3e]" />
          </div>
          <p className="font-semibold">48</p>
          <p className="text-xs text-muted-foreground">Plants</p>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-2">
            <TrendingUp className="w-5 h-5 text-[#f97316]" />
          </div>
          <p className="font-semibold">92%</p>
          <p className="text-xs text-muted-foreground">Success</p>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <p className="font-semibold">2</p>
          <p className="text-xs text-muted-foreground">Years</p>
        </Card>
      </div>

      {/* Contact Information */}
      <div>
        <h3 className="font-semibold mb-3 px-1">Contact Information</h3>
        <Card className="divide-y">
          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium">john.delacruz@sanpedro.gov.ph</p>
            </div>
          </div>

          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <Phone className="w-5 h-5 text-[#2d7a3e]" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="font-medium">+63 917 123 4567</p>
            </div>
          </div>

          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-medium">San Pedro, Laguna</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Organization */}
      <div>
        <h3 className="font-semibold mb-3 px-1">Organization</h3>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Organization" className="w-14 h-14 rounded-xl" />
            <div className="flex-1">
              <p className="font-semibold">City Agriculture Office</p>
              <p className="text-sm text-muted-foreground">San Pedro, Laguna</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button className="w-full bg-[#2d7a3e] hover:bg-[#236630]">
          Edit Profile
        </Button>
        <Button variant="outline" className="w-full">
          View Activity History
        </Button>
      </div>
    </div>
  );
}
