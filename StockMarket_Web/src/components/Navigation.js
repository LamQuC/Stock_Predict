import React from 'react';
import { NavLink } from 'react-router-dom';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import { Box } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#90ee90', // Màu light green
    },
    grey: {
      100: '#f5f5f5',
      200: '#eeeeee',
      300: '#e0e0e0',
    },
  },
  typography: {
    fontSize: 16,
    fontFamily: 'Nunito',
    fontWeightSemiBold: 600,
  },
  shape: {
    borderRadius: 12, // Góc bo to hơn
  },
});

const NavContainer = styled(Box)(({ theme }) => ({
  width: '40%',
  marginTop: theme.spacing(4),
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  border: `2px solid ${theme.palette.primary.main}`, // Độ rộng và màu viền
  borderRadius: theme.shape.borderRadius,
  margin: 'auto',
}));

const StyledNavLink = styled(NavLink)(({ theme, isActive }) => ({
  width: '100%',
  textAlign: 'center',
  fontFamily: 'Nunito',
  margin: theme.spacing(0.5),
  fontSize: theme.typography.fontSize,
  textTransform: 'capitalize',
  fontWeight: theme.typography.fontWeightSemiBold,
  backgroundColor: 'transparent', // Nền trong suốt
  color: theme.palette.grey[100], // Màu chữ trắng
  '&:hover': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.grey[300],
  },
  '&.active': { // Thêm kiểu dáng cho lựa chọn active
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.grey[300],
  },
  border: 0,
  cursor: 'pointer',
  borderRadius: theme.shape.borderRadius + 4, // Góc bo rộng hơn 1 chút
}));

const Navigation = () => {
  return (
    <ThemeProvider theme={theme}>
      <NavContainer>
        <StyledNavLink exact to="/" activeClassName="active">
          Table mode
        </StyledNavLink>
        <StyledNavLink to="/saved" activeClassName="active">
          Chart mode
        </StyledNavLink>
        <StyledNavLink to="/SW" activeClassName="active">
          Screen Widget
        </StyledNavLink>
      </NavContainer>
    </ThemeProvider>
  );
}

export default Navigation;
