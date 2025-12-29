'use client';

import { HTMLMotionProps, motion } from 'framer-motion';

interface IAnimatedFade extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    delay?: number;
    direct?: 'up' | 'down' | 'left' | 'right';
    once?: boolean;
    duration?: number;
    isCheckInView?: boolean;
}

export function AnimatedFade({
    children,
    delay = 0,
    direct = 'up',
    once = true,
    duration = 0.5,
    isCheckInView = true,
    ...props
}: IAnimatedFade) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.8, // Nhỏ lại một chút khi bắt đầu
                rotate: direct === 'left' ? -5 : direct === 'right' ? 5 : 0, // Xoay nhẹ
                [direct === 'up' || direct === 'down' ? 'y' : 'x']:
                    direct === 'up' || direct === 'left' ? 40 : -40,
            }}
            viewport={{ once }}
            whileInView={
                isCheckInView
                    ? {
                          opacity: 1,
                          scale: [1.05, 1], // Nảy nhẹ ra rồi về
                          rotate: 0, // Quay về trạng thái bình thường
                          [direct === 'up' || direct === 'down' ? 'y' : 'x']: 0,
                      }
                    : undefined
            }
            animate={
                !isCheckInView
                    ? {
                          opacity: 1,
                          scale: [1.05, 1],
                          rotate: 0,
                          [direct === 'up' || direct === 'down' ? 'y' : 'x']: 0,
                      }
                    : undefined
            }
            exit={{
                opacity: 0,
                scale: 0.9, // Thu nhỏ nhẹ khi biến mất
                rotate: direct === 'left' ? -5 : direct === 'right' ? 5 : 0,
            }}
            transition={{
                duration,
                delay,
                ease: 'easeOut',
                type: 'spring', // Dùng spring để chuyển động tự nhiên hơn
                stiffness: 120, // Điều chỉnh độ đàn hồi
                damping: 10, // Giảm rung lắc
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
}
