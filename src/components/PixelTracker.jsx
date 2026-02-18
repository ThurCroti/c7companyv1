import { useEffect } from 'react';

const PIXEL_ID = import.meta.env.VITE_FA_PIXEL_ID || 'YOUR-PIXEL-ID-HERE'; // Replace with actual ID or use env var

const PixelTracker = () => {
    useEffect(() => {
        // Initialize Facebook Pixel
        if (!window.fbq) {
            !function (f, b, e, v, n, t, s) {
                if (f.fbq) return; n = f.fbq = function () {
                    n.callMethod ?
                    n.callMethod.apply(n, arguments) : n.queue.push(arguments)
                };
                if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
                n.queue = []; t = b.createElement(e); t.async = !0;
                t.src = v; s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s)
            }(window, document, 'script',
                'https://connect.facebook.net/en_US/fbevents.js');

            window.fbq('init', PIXEL_ID);
        }

        // Track PageView
        window.fbq('track', 'PageView');

    }, []);

    return null; // This component renders nothing
};

export default PixelTracker;
