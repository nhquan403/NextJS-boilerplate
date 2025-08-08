'use client';

import { useEffect, useState } from 'react';

export function useIos() {
    const [isIOS, setIsIOS] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const device = window.navigator.userAgent;
            setIsIOS(
                Boolean(device.match(/BlackBerry|iPhone|iPod|Opera Mini|IEMobile|WPDesktop/i)),
            );
        }
    }, []);

    return isIOS;
}
