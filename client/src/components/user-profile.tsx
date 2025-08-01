import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { usePosts } from "@/hooks/use-posts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export function UserProfile() {
  const { user, updateProfile } = useAuth();
  const { posts } = usePosts();
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [loading, setLoading] = useState(false);

  const userPosts = posts.filter(post => post.userId === user?.id);
  const connectionCount = 156; // Mock data as requested in the design

  const handleSave = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      await updateProfile({ username, bio });
      setIsEditing(false);
      toast({ title: "Profile updated successfully!" });
    } catch (error: any) {
      toast({
        title: "Error updating profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
          </svg>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-1">{user.username}</h3>
        <p className="text-gray-600 text-sm mb-4">{user.bio || "Community enthusiast and tech lover"}</p>
        
        <div className="flex justify-center space-x-4 text-sm">
          <div className="text-center">
            <div className="font-semibold text-gray-900">{userPosts.length}</div>
            <div className="text-gray-600">Posts</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-900">{connectionCount}</div>
            <div className="text-gray-600">Connections</div>
          </div>
        </div>
        
        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogTrigger asChild>
            <Button 
              className="w-full mt-4 bg-gray-100 text-gray-900 hover:bg-gray-200 transition-colors"
              onClick={() => {
                setUsername(user.username);
                setBio(user.bio || "");
              }}
            >
              Edit Profile
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-username" className="block text-sm font-medium text-gray-900 mb-2">
                  Username
                </Label>
                <Input
                  id="edit-username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              
              <div>
                <Label htmlFor="edit-bio" className="block text-sm font-medium text-gray-900 mb-2">
                  Bio
                </Label>
                <Textarea
                  id="edit-bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Tell us about yourself..."
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={loading}
                  className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
