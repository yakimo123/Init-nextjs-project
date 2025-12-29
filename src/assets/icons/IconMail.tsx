import { customUnitFn } from '@/utils';
import * as React from 'react';
import { SVGProps } from 'react';
const IconMail = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={customUnitFn(29)}
        height={customUnitFn(22)}
        viewBox="0 0 29 22"
        fill="none"
        {...props}
    >
        <path
            fill="#FCF8C9"
            d="M2.604 22c-.743 0-1.362-.242-1.858-.726S0 20.186 0 19.461V2.539C0 1.816.249 1.212.746.728S1.862 0 2.602 0h23.796c.741 0 1.36.243 1.856.728S29 1.817 29 2.539v16.923c0 .723-.249 1.327-.746 1.812-.497.485-1.116.727-1.856.726H2.604ZM14.5 11.182l12.889-8.22-.496-1.39L14.5 9.428 2.107 1.57l-.496 1.391 12.889 8.22Z"
        />
    </svg>
);
export default IconMail;
