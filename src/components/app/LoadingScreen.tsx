// src/components/common/LoaderWrapper.tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading } from '@/src/lib/store/features/loaderSlice';
import { RootState } from '@/src/lib/store/store';
import { Suspense } from 'react';
import RouteLoader from "@/src/components/app/RouteLoader";

interface LoaderWrapperProps {
    children: React.ReactNode;
}

export default function LoaderWrapper({ children }: LoaderWrapperProps) {
    const isLoading = useSelector((state: RootState) => state.loader.isLoading);
    const dispatch = useDispatch();
    const pathname = usePathname();

    // Automatically hide loader after route change
    useEffect(() => {
        if (isLoading) {
            const timeout = setTimeout(() => {
                dispatch(setLoading(false));
            }, 1500); // adjust as needed
            return () => clearTimeout(timeout);
        }
    }, [isLoading, dispatch]);

    // Hide loader instantly when route/pathname changes
    useEffect(() => {
        dispatch(setLoading(false));
    }, [pathname, dispatch]);

    return (
        <>
            {isLoading && <RouteLoader />}
            <Suspense fallback={<RouteLoader />}>
                {children}
            </Suspense>
        </>
    );
}
