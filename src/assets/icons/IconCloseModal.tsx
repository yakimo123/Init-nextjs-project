import { customUnitFn } from '@/utils';
import * as React from 'react';
import { SVGProps } from 'react';
const IconCloseModal = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={customUnitFn(24)}
        height={customUnitFn(24)}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <path
            strokeLinecap="square"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10ZM15.5 8.5l-7 7M15.5 15.5l-7-7"
        />
    </svg>
);
export default IconCloseModal;
