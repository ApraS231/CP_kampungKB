import React from 'react';

interface ClaySkeletonProps extends React.HTMLAttributes<HTMLDivElement> { }

export function ClaySkeleton({ className = '', style }: ClaySkeletonProps) {
    return (
        <div
            className={`animate-pulse bg-slate-200 rounded-xl ${className}`}
            style={style}
        />
    );
}
