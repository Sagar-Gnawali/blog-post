import React, { useState, useEffect, PropsWithChildren } from 'react';
import { createPortal } from 'react-dom';

export const Modal = ({ isOpen, onClose, children }: PropsWithChildren<{ isOpen: boolean, onClose: () => void }>) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!mounted || !isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 flex items-center justify-center p-4 backdrop-blur-[2px] bg-black/10" onClick={onClose}>
            <div
                className="relative max-w-lg w-full p-6 bg-white rounded-xl shadow-2xl transform transition-all sm:p-8"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 cursor-pointer hover:text-gray-900 transition-colors duration-200"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {children}
            </div>
        </div>,
        document.body
    );
};