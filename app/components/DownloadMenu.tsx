'use client';

import { useState, useRef, useEffect } from 'react';
import { Monitor, ChevronDown } from 'lucide-react';

export function DownloadMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Prevent body scroll when hovering over menu
    useEffect(() => {
        const scrollContainer = scrollRef.current;

        if (scrollContainer && isOpen) {
            const preventScroll = (e: WheelEvent) => {
                e.preventDefault();
                e.stopPropagation();
                scrollContainer.scrollLeft += e.deltaY;
            };

            scrollContainer.addEventListener('wheel', preventScroll, { passive: false });

            return () => {
                scrollContainer.removeEventListener('wheel', preventScroll);
            };
        }
    }, [isOpen]);

    const handleDownload = (file: string) => {
        window.location.href = file;
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group relative border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 min-w-[240px] justify-center font-medium"
            >
                <Monitor className="w-5 h-5" />
                <span>Get Desktop Studio</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <>
                    {/* Backdrop overlay */}
                    <div
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9998]"
                        onClick={() => setIsOpen(false)}
                    />
                    {/* Menu */}
                    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[900px] bg-[#1A1A1A] border border-white/20 rounded-xl shadow-2xl z-[9999]">
                        <div
                            ref={scrollRef}
                            className="overflow-x-auto scrollbar-hide touch-pan-x"
                        >
                            <div className="flex gap-0 min-w-[640px]">
                                {/* Windows */}
                                <div className="flex-1 relative group">
                                    <button
                                        onClick={() => handleDownload('/HeliosStudios-Windows-4.zip')}
                                        className="w-full px-6 py-4 text-center text-white hover:bg-white/10 transition-colors duration-200 flex flex-col items-center gap-2 border-r border-white/10"
                                    >
                                        <img
                                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAxMC41NkwxOC43NSA4Ljc1VjIzSDFWMTAuNTZ6TTAgMzcuNDRMMTguNzUgMzkuMjVWMjVIMXYxMi40NHpNMjEgOC40M0w0NyA2djE3SDIxVjguNDN6TTIxIDM5LjU3TDQ3IDQyVjI1SDIxdjE0LjU3eiIvPjwvc3ZnPg=="
                                            alt="Windows"
                                            className="w-8 h-8"
                                        />
                                        <div>
                                            <div className="font-medium text-sm">Windows</div>
                                            <div className="text-xs text-white/60">.zip</div>
                                        </div>
                                    </button>
                                </div>

                                {/* Mac */}
                                <div className="flex-1 relative group">
                                    <button
                                        disabled
                                        className="w-full px-6 py-4 text-center text-white/40 cursor-not-allowed transition-colors duration-200 flex flex-col items-center gap-2 border-r border-white/10"
                                    >
                                        <img
                                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzYuMyAxNC43Yy0xLjYtMi0zLjctMy4xLTYtMy4xLTIgMC00IDEtNiAyLjgtMiAxLjgtNCAxLjgtNiAwLTItMS44LTQtMi44LTYtMi44LTMuMSAwLTYgMS43LTggNC42LTIuNiAzLjctMyA4LjMtMSAxMi4zIDEuNSAzLjEgNCAxMC40IDcuNSAxMC40IDEuNSAwIDIuNS0uNyA0LTEuNyAxLjUtMSAzLjItMS43IDUtMS43IDEuOCAwIDMuNS44IDUgMS43IDEuNSAxIDIuNiAxLjcgNCAxLjcgMy41IDAgNi03LjMgNy41LTEwLjQgMi02LTIuNi04LjctMi4yLTguN3pNMjcuMyAxMS44YzEuNS0yIDIuMi00LjUgMS44LTYuOC0yLjIuMy00IDIuMy01LjUgNC4zLTEuNSAyLTIuMiA0LjUtMS44IDYuOCAyLjItLjMgNC0yLjMgNS41LTQuM3oiLz48L3N2Zz4="
                                            alt="Mac"
                                            className="w-8 h-8 opacity-40"
                                        />
                                        <div>
                                            <div className="font-medium text-sm">macOS</div>
                                            <div className="text-xs text-white/60">.dmg</div>
                                        </div>
                                    </button>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black/90 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                        Coming Soon
                                    </div>
                                </div>

                                {/* Linux DEB */}
                                <div className="flex-1 relative group">
                                    <button
                                        disabled
                                        className="w-full px-6 py-4 text-center text-white/40 cursor-not-allowed transition-colors duration-200 flex flex-col items-center gap-2 border-r border-white/10"
                                    >
                                        <img
                                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjQgMi41QzEyIDIuNSAyLjUgMTIgMi41IDI0UzEyIDQ1LjUgMjQgNDUuNSA0NS41IDM2IDQ1LjUgMjQgMzYgMi41IDI0IDIuNXpNMTggMzMuM2wtMS41LTEuNWMtLjMtLjMtLjMtLjggMC0xLjFsNS41LTUuNWMuMy0uMy44LS4zIDEuMSAwbDEuNSAxLjVjLjMuMy4zLjggMCAxLjFsLTUuNSA1LjVjLS4zLjMtLjguMy0xLjEgMHptOC44LTguM2wtMS41IDEuNWMtLjMuMy0uOC4zLTEuMSAwbC01LjUtNS41Yy0uMy0uMy0uMy0uOCAwLTEuMWwxLjUtMS41Yy4zLS4zLjgtLjMgMS4xIDBsNS41IDUuNWMuMy4zLjMuOCAwIDEuMXoiLz48L3N2Zz4="
                                            alt="Linux"
                                            className="w-8 h-8 opacity-40"
                                        />
                                        <div>
                                            <div className="font-medium text-sm">Linux DEB</div>
                                            <div className="text-xs text-white/60">Debian/Ubuntu</div>
                                        </div>
                                    </button>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black/90 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                        Coming Soon
                                    </div>
                                </div>

                                {/* Linux RPM */}
                                <div className="flex-1 relative group">
                                    <button
                                        disabled
                                        className="w-full px-6 py-4 text-center text-white/40 cursor-not-allowed transition-colors duration-200 flex flex-col items-center gap-2"
                                    >
                                        <img
                                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjQgMi41QzEyIDIuNSAyLjUgMTIgMi41IDI0UzEyIDQ1LjUgMjQgNDUuNSA0NS41IDM2IDQ1LjUgMjQgMzYgMi41IDI0IDIuNXpNMTggMzMuM2wtMS41LTEuNWMtLjMtLjMtLjMtLjggMC0xLjFsNS41LTUuNWMuMy0uMy44LS4zIDEuMSAwbDEuNS0xLjVjLjMuMy4zLjggMCAxLjFsLTUuNSA1LjVjLS4zLjMtLjguMy0xLjEgMHptOC44LTguM2wtMS41IDEuNWMtLjMuMy0uOC4zLTEuMSAwbC01LjUtNS41Yy0uMy0uMy0uMy0uOCAwLTEuMWwxLjUtMS41Yy4zLS4zLjgtLjMgMS4xIDBsNS41IDUuNWMuMy4zLjMuOCAwIDEuMXoiLz48L3N2Zz4="
                                            alt="Linux"
                                            className="w-8 h-8 opacity-40"
                                        />
                                        <div>
                                            <div className="font-medium text-sm">Linux RPM</div>
                                            <div className="text-xs text-white/60">Fedora/RHEL</div>
                                        </div>
                                    </button>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black/90 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                        Coming Soon
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
