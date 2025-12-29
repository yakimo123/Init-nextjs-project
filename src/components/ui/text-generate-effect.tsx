'use client';
import { useEffect } from 'react';
import { motion, stagger, useAnimate, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

export const TextGenerateEffect = ({
    words,
    className,
    filter = true,
    duration = 0.5,
}: {
    words: string;
    className?: string;
    filter?: boolean;
    duration?: number;
}) => {
    const [scope, animate] = useAnimate();
    const isInView = useInView(scope, { once: true, amount: 0.2 }); // Kiểm tra khi vào màn hình

    let wordsArray = words.split(' ');

    useEffect(() => {
        if (isInView) {
            animate(
                'span',
                {
                    opacity: 1,
                    filter: filter ? 'blur(0px)' : 'none',
                },
                {
                    duration: duration || 1,
                    delay: stagger(0.2),
                },
            );
        }
    }, [isInView]);

    const renderWords = () => {
        return (
            <motion.div ref={scope}>
                {wordsArray.map((word, idx) => (
                    <motion.span
                        key={word + idx}
                        className=""
                        style={{
                            filter: filter ? 'blur(10px)' : 'none',
                        }}
                    >
                        {word}{' '}
                    </motion.span>
                ))}
            </motion.div>
        );
    };

    return (
        <div className={cn('', className)}>
            <div className="">{renderWords()}</div>
        </div>
    );
};
