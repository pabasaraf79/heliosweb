export const getCloudinaryUrl = (publicId: string, resourceType: 'image' | 'video' | 'raw' = 'image') => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) {
    console.error('NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set');
    return '';
  }
  
  // Clean publicId - remove leading slash if present
  const cleanPublicId = publicId.startsWith('/') ? publicId.slice(1) : publicId;
  
  // Format: https://res.cloudinary.com/<cloud_name>/<resource_type>/upload/<public_id>
  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${cleanPublicId}`;
};
