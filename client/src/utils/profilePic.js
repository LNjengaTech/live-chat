const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const getProfilePicUrl = (profilePic) => {
  //ff no profile pic, return default avatar
  if (!profilePic) {
    return "/avatar.png";
  }



  //if it starts with /uploads, prepend the API base URL
  if (profilePic.startsWith('/uploads')) {
    return `${API_BASE_URL}${profilePic}`;
  }

  //if it's already a full URL (starts with http), return as is
//   if (profilePic.startsWith('http')) {
//     return profilePic;
//   }  //otherwise, assume it's a relative path and prepend API URL

  return `${API_BASE_URL}${profilePic}`;
};

export default getProfilePicUrl;