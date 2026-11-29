import { createTheme } from '@mui/material/styles';

// Colors and sizes come from CSS variables (public/theme.css) so they can be
// changed in a production build without recompiling.
const theme = createTheme({
  typography: {
    fontFamily: 'var(--font-family)',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: 'var(--font-size-button)',
          fontWeight: 700,
          borderRadius: 8,
          '&.MuiButton-contained': {
            color: '#fff',
            backgroundColor: 'var(--color-accent)',
            '&:hover': { backgroundColor: 'var(--color-accent)', filter: 'brightness(0.92)' },
            '&.Mui-disabled': { color: '#fff', backgroundColor: 'var(--color-accent)', opacity: 0.5 },
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: { root: { fontSize: 'var(--font-size-label)', color: 'var(--color-label)' } },
    },
    MuiInputLabel: {
      styleOverrides: { root: { fontSize: 'var(--font-size-label)' } },
    },
    MuiMenuItem: {
      styleOverrides: { root: { fontSize: 'var(--font-size-label)', color: 'var(--color-label)' } },
    },
    MuiFormControlLabel: {
      styleOverrides: { label: { fontSize: 'var(--font-size-label)', color: 'var(--color-label)' } },
    },
    MuiRadio: {
      styleOverrides: {
        root: { '&.Mui-checked': { color: 'var(--color-accent)' } },
      },
    },
    MuiFormGroup: {
      styleOverrides: { root: { flexWrap: 'nowrap' } },
    },
    MuiSlider: {
      styleOverrides: {
        valueLabel: { backgroundColor: 'var(--color-accent)' },
        markLabel: {
          fontSize: 'var(--font-size-label)',
          color: 'var(--color-label)',
          letterSpacing: 'normal',
          marginLeft: '10%',
          '&.MuiSlider-markLabelActive': { color: 'var(--color-label)' },
        },
      },
    },
  },
});

export default theme;
