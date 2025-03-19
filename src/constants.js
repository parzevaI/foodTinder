export const COLORS = {
  white: 'hsl(0deg 0% 100%)',
  black: 'hsl(0deg 0% 0%)',
  teal: 'hsl(172deg, 75.7%, 27.5%)',

  lightGray: 'hsl(214deg, 14.3%, 22%)',
  mediumGray: 'hsl(217deg, 16.5%, 15.5%)',
  darkGray: 'hsl(210deg, 19%, 8.24%)',

  primary: 'hsl(356deg, 94.7%, 63.1%)',

  like: 'hsl(112deg, 50.6%, 51.6%)',
  dislike: 'hsl(347deg, 88.8%, 57.8%)',
};

export const WEIGHTS = {
  normal: 500,
  medium: 600,
  bold: 900,
};



const BREAKPOINTS = {
  laptopMax: 1300,
  tabletMax: 950,
  phoneMax: 600,
};

export const QUERIES = {
  laptopAndDown: `(max-width: ${BREAKPOINTS.laptopMax / 16}rem)`,
  tabletAndDown: `(max-width: ${BREAKPOINTS.tabletMax / 16}rem)`,
  phoneAndDown: `(max-width: ${BREAKPOINTS.phoneMax / 16}rem)`,
};
