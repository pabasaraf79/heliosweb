import cv2
import os

def extract_frames(video_path, output_dir, max_width=1280, quality=80):
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        print(f"Error opening video file {video_path}")
        return

    fps = cap.get(cv2.CAP_PROP_FPS)
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    
    print(f"Video Info:")
    print(f"  FPS: {fps}")
    print(f"  Total Frames: {total_frames}")
    print(f"  Resolution: {width}x{height}")
    
    # Calculate target dimensions
    scale = 1.0
    if width > max_width:
        scale = max_width / width
        target_width = max_width
        target_height = int(height * scale)
    else:
        target_width = width
        target_height = height

    print(f"Exporting to {target_width}x{target_height} WebP frames with quality={quality}...")

    count = 0
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        
        if scale != 1.0:
            frame = cv2.resize(frame, (target_width, target_height), interpolation=cv2.INTER_AREA)
        
        # Save as webp
        output_path = os.path.join(output_dir, f"frame_{count:03d}.webp")
        cv2.imwrite(output_path, frame, [cv2.IMWRITE_WEBP_QUALITY, quality])
        
        count += 1
        if count % 30 == 0:
            print(f"  Progress: {count}/{total_frames} frames processed")

    cap.release()
    print(f"Done! Extracted {count} frames to {output_dir}")

if __name__ == "__main__":
    video_path = os.path.join("public", "jesse james.mp4")
    output_dir = os.path.join("public", "frames")
    extract_frames(video_path, output_dir, max_width=1280, quality=85)
