import { useState, useRef } from "react";
import { X, Camera, Loader2 } from "lucide-react";
import useAuthStore from "../store/useAuthStore";
import useUpdateProfile from "../hooks/useUpdateProfile";
import { getProfilePicUrl } from "../utils/profilePic";

const ProfileModal = ({ onClose }) => {
  const { authUser } = useAuthStore();
  const { updateProfile, loading } = useUpdateProfile();
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  // Compress image before upload
  const compressImage = (file, maxWidth = 800, quality = 0.8) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Resize if image is too large
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
          
          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          canvas.toBlob(
            (blob) => {
              resolve(new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now(),
              }));
            },
            'image/jpeg',
            quality
          );
        };
        
        img.onerror = reject;
      };
      
      reader.onerror = reject;
    });
  };

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    // Validate file type
    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    try {
      // Compress the image
      const compressedFile = await compressImage(selectedFile);
      
      console.log('Original size:', (selectedFile.size / 1024).toFixed(2), 'KB');
      console.log('Compressed size:', (compressedFile.size / 1024).toFixed(2), 'KB');
      
      // Check compressed size (should be under 5MB now)
      if (compressedFile.size > 5 * 1024 * 1024) {
        alert("Image is still too large after compression. Please select a smaller image.");
        return;
      }

      setFile(compressedFile);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(compressedFile);
    } catch (error) {
      console.error('Error compressing image:', error);
      alert('Failed to process image. Please try another file.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      await updateProfile(formData);
      alert("Profile updated successfully!");
      onClose();
    } catch (error) {
      alert("Failed to update profile: " + error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>

        {/* Profile Picture Section */}
        <div className="flex flex-col items-center gap-4 mb-6">
          <div className="relative">
            <img
              src={preview || getProfilePicUrl(authUser.profilePic)}
              onError={(e) => {
                e.target.src = "/avatar.png"; // Fallback if image fails to load
              }}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-primary-blue"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              className="absolute bottom-0 right-0 p-2 bg-primary-blue text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg disabled:opacity-50"
            >
              <Camera size={20} />
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            disabled={loading}
          />

          <div className="text-center">
            <p className="font-semibold text-lg">{authUser.username}</p>
            <p className="text-sm opacity-60">Click camera to change photo</p>
            {file && (
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                Image compressed: {(file.size / 1024).toFixed(0)} KB
              </p>
            )}
          </div>
        </div>

        {/* Save Button - only show when file is selected */}
        {file && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary-blue text-white rounded-xl font-medium hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Uploading...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProfileModal;