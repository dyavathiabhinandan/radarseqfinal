import type {Config} from 'tailwindcss';
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{navy:'#062a4a',deep:'#041c33',teal:{DEFAULT:'#00a9b7',bright:'#19d3e6'}},fontFamily:{display:['Sora','sans-serif'],body:['Manrope','sans-serif']}}},plugins:[]} satisfies Config;
