const config = {
  plugins: {
    '@tailwindcss/postcss': {},
    'postcss-preset-mantine': {},
    'postcss-simple-vars': {
      variables: {
        'mantine-breakpoint-xs': '36em',
        'mantine-breakpoint-sm': '48em',
        'mantine-breakpoint-md': '62em',
        'mantine-breakpoint-lg': '75em',
        'mantine-breakpoint-xl': '88em',
        // custom breakpoints
        'mantine-breakpoint-376': '376px',
        'mantine-breakpoint-426': '426px',
        'mantine-breakpoint-420': '420px',
        'mantine-breakpoint-615': '615px',
        'mantine-breakpoint-640': '640px',
        'mantine-breakpoint-1024': '1024px',
        'mantine-breakpoint-1280': '1280px',
        'mantine-breakpoint-1439': '1439px',
      },
    },
  },
};

export default config;
