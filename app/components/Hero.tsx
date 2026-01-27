'use client';

import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { DownloadMenu } from './DownloadMenu';
import { useState, useEffect, useRef } from 'react';
import { getCloudinaryUrl } from '../lib/cloudinary';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [totalFrames, setTotalFrames] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRate = 30; // Assuming 30fps, adjust if different

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate total frames when video loads
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleLoadedMetadata = () => {
        const frames = Math.floor(video.duration * frameRate);
        setTotalFrames(frames);
      };
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      return () => video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    }
  }, []);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // At top of page
      if (window.scrollY === 0) {
        if (e.deltaY < 0) {
          // Scrolling up - advance video forward one frame
          e.preventDefault();
          setCurrentFrame(prev => Math.min(totalFrames - 1, prev + 1));
        } else if (e.deltaY > 0 && currentFrame > 0) {
          // Scrolling down but video not at first frame - rewind video
          e.preventDefault();
          setCurrentFrame(prev => Math.max(0, prev - 1));
        }
        // If currentFrame === 0 and scrolling down, allow normal scroll (don't prevent)
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentFrame, totalFrames]);

  // Update video currentTime based on frame
  useEffect(() => {
    if (videoRef.current && totalFrames > 0) {
      const timePerFrame = 1 / frameRate;
      videoRef.current.currentTime = currentFrame * timePerFrame;
    }
  }, [currentFrame, totalFrames]);

  useEffect(() => {
    console.log('Video URL:', getCloudinaryUrl('jesse_james.mp4', 'video'));
  }, []);

  // Calculate effects based on scroll and frame progress
  // Frame progress reduces effects (clearer as video advances)
  // Scroll progress increases effects (darker as page scrolls)
  const frameProgress = totalFrames > 0 ? currentFrame / totalFrames : 0;
  const scrollProgress = Math.min(1, scrollY / 300);

  // Combine: start at base values, reduce with frames, increase with scroll
  const blurAmount = Math.max(0, 8 * scrollProgress - 8 * frameProgress); // Less blur as frames advance
  const brightnessAmount = Math.min(1.0, 0.2 + (0.8 * frameProgress) + (0.4 * (1 - scrollProgress))); // Brighter as frames advance
  const noiseOpacity = Math.max(0, 0.4 * scrollProgress - 0.4 * frameProgress); // Less noise as frames advance
  const overlayOpacity = (1 - frameProgress) * (0.5 + 0.45 * scrollProgress); // Completely disappears at full frame progress

  // Title fades with both scroll and frames
  const effectiveScroll = scrollY + (frameProgress * 300);
  const titleOpacity = Math.max(0, 1 - effectiveScroll / 300);

  return (
    <>
      {/* Fixed Title Section - stays in place while content scrolls over */}
      <section className="fixed inset-0 min-h-screen flex items-start justify-center pt-[15vh] overflow-hidden z-0">
        {/* Background Video with Overlay */}
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              filter: `blur(${blurAmount}px) brightness(${brightnessAmount})`,
            }}
            muted
            playsInline
            preload="auto"
          >
            <source src={getCloudinaryUrl('jesse_james.mp4', 'video')} type="video/mp4" />
          </video>
          {/* Film grain noise overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E)',
              backgroundRepeat: 'repeat',
              opacity: noiseOpacity,
            }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505] to-[#050505]"
            style={{ opacity: overlayOpacity }}
          />
        </div>

        {/* Title Content */}
        <div
          className="relative z-10 container mx-auto px-6 text-center transition-opacity duration-300"
          style={{ opacity: titleOpacity }}
        >
          {/* Main Headline with Glow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="font-condensed text-[clamp(4rem,15vw,14rem)] leading-[0.9] tracking-tighter mb-6 text-white uppercase"
              style={{
                textShadow: '0 0 5px rgba(255, 170, 59, 0.6), 0 0 10px rgba(255, 142, 12, 1), 0 0 20px rgba(255, 123, 0, 0.66)',
              }}
            >
              Shoot<br />Cinema.
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p
              className="font-serif text-[clamp(1rem,2.5vw,1.75rem)] text-[#CCCCCC] max-w-3xl mx-auto italic"
              style={{
                textShadow: '0 0 5px rgba(255, 170, 59, 0.6), 0 0 10px rgba(255, 142, 12, 1), 0 0 20px rgba(255, 123, 0, 0.66)',
              }}
            >
              Opengate 12bit ProRes. Real-time Film Emulation. Full Manual Control.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator - positioned at bottom of viewport */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/40 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Spacer to push content below the fixed title section */}
      <div className="h-screen" />

      {/* Scrollable Content Section - scrolls over the title */}
      <section className="relative z-10 overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#050505] to-[#000000]" />

        {/* Radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(20,20,25,0.8),transparent_50%)]" />

        {/* Subtle film grain texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E)',
            backgroundRepeat: 'repeat',
          }}
        />

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            {/* Phone Mockups - Three phones side by side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="mb-12 relative mx-auto flex items-center justify-center -space-x-8"
              style={{ maxWidth: '900px' }}
            >
              {/* Left Phone - tilted */}
              <div className="relative transform -rotate-6 translate-y-4 hover:rotate-0 hover:translate-y-0 transition-all duration-500">
                <img
                  src="/phone3.png"
                  alt="Helios Camera App"
                  className="w-72 md:w-80 lg:w-96 drop-shadow-2xl"
                />
              </div>

              {/* Center Phone - front */}
              <div className="relative z-10 transform hover:scale-105 transition-all duration-500">
                <img
                  src="/phone1.png"
                  alt="Helios Camera App"
                  className="w-56 md:w-64 lg:w-72 drop-shadow-2xl"
                />
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-[#FF9500]/10 blur-3xl -z-10" />
              </div>

              {/* Right Phone - tilted */}
              <div className="relative transform rotate-6 translate-y-4 hover:rotate-0 hover:translate-y-0 transition-all duration-500">
                <img
                  src="/phone2.png"
                  alt="Helios Camera App"
                  className="w-72 md:w-80 lg:w-96 drop-shadow-2xl"
                />
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center relative"
            >
              <a
                href="https://play.google.com/store/apps/details?id=com.helioscam.app&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-[#FF9500] hover:bg-[#FF9500]/90 text-[#050505] px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#FF9500]/50 flex items-center gap-2 min-w-[240px] justify-center font-medium"
              >
                <Download className="w-5 h-5" />
                <span>Download for Android</span>
              </a>

              <DownloadMenu />
            </motion.div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="mt-16"
            >
              <p className="font-serif italic text-[#999999] text-sm">
                Analog soul, Digital heart
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
