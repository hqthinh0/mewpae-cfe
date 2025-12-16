'use client';

import { rem, Container, createTheme } from '@mantine/core';
import { Lexend_Deca } from 'next/font/google';

const LexendDeca = Lexend_Deca({
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  subsets: ['latin'],
});
// import localFont from 'next/font/local';

// const LexendDeca = localFont({
//     src: [
//         {
//             path: '../../public/fonts/LexendDeca/static/LexendDeca-Light.ttf',
//             weight: '300',
//             style: 'light',
//         },
//         {
//             path: '../../public/fonts/LexendDeca/static/LexendDeca-Regular.ttf',
//             weight: '400',
//             style: 'normal',
//         },
//         {
//             path: '../../public/fonts/LexendDeca/static/LexendDeca-Medium.ttf',
//             weight: '500',
//             style: 'medium',
//         },
//         {
//             path: '../../public/fonts/LexendDeca/static/LexendDeca-SemiBold.ttf',
//             weight: '600',
//             style: 'semi-bold',
//         },
//         {
//             path: '../../public/fonts/LexendDeca/static/LexendDeca-Bold.ttf',
//             weight: '700',
//             style: 'bold',
//         },
//     ],
// });

const CONTAINER_SIZES: Record<string, string> = {
  '1280px': '1200px',
  '1024px': '960px',
  '768px': '720px',
  '640px': '640px',
  '425px': '100%',
  '375px': '100%',
  '320px': '100%',
};

export const theme = createTheme({
  colors: {
    // Primary blue palette (from light to dark)
    ft: [
      '#e9f3ff',
      '#c8e0ff',
      '#a6cdff',
      '#85b9ff',
      '#63a5ff',
      '#418fff',
      '#0f75ff', // main brand blue
      '#0c64d8',
      '#0a53b1',
      '#08438b',
    ],
    // Button blue palette (slightly deeper)
    btn: [
      '#e6f1ff',
      '#c0dbff',
      '#8dbdff',
      '#5a9eff',
      '#2c86ff',
      '#0f75ff', // primary button color
      '#0d65d6',
      '#0b55ae',
      '#094587',
      '#073762',
    ],
    gray: [
      'rgba( 249, 250, 251, 1)',
      'rgba( 243, 244, 246 ,1)',
      'rgba( 229, 231, 235,1)',
      'rgba( 209, 213, 219,1)',
      'rgba( 156, 163, 175,1)',
      'rgba( 107, 114, 128 ,1)',
      'rgba( 75, 85, 99,1)',
      'rgba( 55, 65, 81 ,1)',
      'rgba( 31, 41, 55 ,1)',
      'rgba( 17, 24, 39 ,1)',
    ],
    white: [
      // from light to dark
      // 'rgba(255, 255, 255 ,1)',
      // 'rgba(255,250,250,1)',
      // 'rgba(240,255,240,1)',
      // 'rgba(245,255,250,1)',
      // 'rgba(240,255,255,1)',
      // 'rgba(240,248,255,1)',
      // 'rgba(248,248,255,1)',
      // 'rgba(245,245,245,1)',
      // 'rgba(255,245,238)',

      // $white:
      'rgba(255, 255, 255, 1)',
      // $antiflash-white:
      'rgba(240, 240, 240, 1)',
      // $platinum:
      'rgba(224, 224, 224, 1)',
      // $silver:
      'rgba(192, 192, 192, 1)',
      // $cadet-gray:
      'rgba(160, 160, 160, 1)',
      // $gray:
      'rgba(128, 128, 128, 1)',
      // $onyx:
      'rgba(64, 64, 64, 1)',
      // $eerie-black:
      'rgba(32, 32, 32, 1)',
      // $night:
      'rgba(16, 16, 16, 1)',
      // $black:
      'rgba(0, 0, 0, 1)',
    ],
    black: [
      'rgba(0, 0, 0, 1)',
      'rgba(14, 15, 14, 1)',
      'rgba(21, 22, 21, 1)',
      'rgba(24, 26, 24, 1)',
      'rgba(27, 29, 27, 1)',
      'rgba(34, 36, 34, 1)',
      'rgba(40, 43, 40, 1)',
      'rgba(44, 47, 44, 1)',
      'rgba(47, 50, 47, 1)',
      'rgba(53, 57, 53, 1)',
    ],
  },
  ...LexendDeca.style,
  components: {
    Container: Container.extend({
      vars: (_, { size, fluid }) => ({
        root: {
          '--container-size': fluid
            ? '100%'
            : size !== undefined && size in CONTAINER_SIZES
              ? CONTAINER_SIZES[size]
              : rem(size),
          maxWidth: 1200,
          paddingLeft: '1rem',
          paddingRight: '1rem',
        },
      }),
    }),
    // Container: {
    //     styles: {
    //         root: {
    //             maxWidth: 1280,
    //             paddingLeft: '1rem',
    //             paddingRight: '1rem',
    //             '.mantine-Table-root tr td': {
    //                 fontSize: '16px',
    //                 color: '#4b5563',
    //             },
    //             // [theme.fn.smallerThan(1536)]: {
    //             //     maxWidth: 1248,
    //             // },
    //             [theme.fn.smallerThan(1281)]: {
    //                 maxWidth: '1024px',
    //             },
    //             '@media (max-width: 1025px)': {
    //                 maxWidth: '960px',
    //             },
    //             '@media (max-width: 769px)': {
    //                 maxWidth: '768px',
    //                 fontSize: '15px',
    //                 'p': {
    //                     fontSize: '15px',
    //                 },
    //                 'ul li': {
    //                     fontSize: '15px',
    //                 },
    //                 '.mantine-Table-root tr td': {
    //                     fontSize: '15px',
    //                 },
    //             },
    //             '@media (max-width: 641px)': {
    //                 maxWidth: '640px',
    //             },
    //             '@media (max-width: 426px)': {
    //                 maxWidth: '425px',
    //             },
    //             '@media (max-width: 376px)': {
    //                 maxWidth: '375px',
    //             },
    //             '@media (max-width: 321px)': {
    //                 maxWidth: '320px',
    //             },
    //         },
    //     },
    // },
    Button: {
      defaultProps: {
        outline: 'none',
        color: 'btn',
        ':focus': {
          outline: 'none',
        },
      },
    },
    Pagination: {
      defaultProps: {
        color: 'btn',
      },
    },
    Select: {
      defaultProps: {
        color: 'btn',
      },
      styles: () => ({
        item: {
          ['&[data-selected]']: {
            // backgroundColor: theme.colors.btn[5],
            backgroundColor: 'btn.5',
          },
        },
      }),
    },
    Text: {
      defaultProps: {
        c: 'dark',
      },
      styles: () => ({
        root: {
          color: '#212529',
        },
      }),
    },
    Title: {
      defaultProps: {
        c: 'dark',
      },
      styles: () => ({
        root: {
          color: '#212529',
        },
      }),
    },
    TextInput: {
      defaultProps: {
        c: 'dark',
      },
      styles: () => ({
        root: {
          color: '#212529',
        },
      }),
    },
  },
  shadows: {
    themeShadow: '0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1)',
  },
  primaryColor: 'ft',
});
