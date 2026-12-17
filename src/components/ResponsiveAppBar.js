import { useState } from 'react'; 
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { Outlet, useNavigate } from 'react-router-dom';


import { createTheme, ThemeProvider, styled } from "@mui/material/styles";
import { green } from "@mui/material/colors";

const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];
const theme = createTheme({
  palette: {
    primary: {
      main: green[100],
    },
    secondary: {
      main: green[200],
    },
  },
});

const ResponsiveAppBar = () => {

  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);

  const navigate = useNavigate();

  const handleOpenNavMenu = (event) => {
    console.log('handleOpenNavMenu');
    console.log(event.target);
    setAnchorElNav(event.target);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  // const handleCloseNavMenu = () => {
  //   setAnchorElNav(null);
  // };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCategoryNavMenu = () => {
      navigate("categories");
  }

  const handleProductNavMenu = () => {
      navigate("products");
  }

   const handlePaymentNavMenu = () => {
      navigate("payments");
  }

   const handleOrderNavMenu = () => {
      navigate("orders");
  }

  return (

    <ThemeProvider theme={theme}>
    <AppBar position="sticky" variant='outlined' >
      <Container  maxWidth="xl">
       <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            noWrap
            component="a"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'outline',
            }}
          >
            Abistone 
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            <Button
                key="categoryList"
                variant='outlined'
                onClick={handleCategoryNavMenu}
                sx={{ my: 2, color: 'blue', display: 'block' }}
              >
                Category List
              </Button>

              <Button
                key="productList"
                variant='outlined'
                onClick={handleProductNavMenu}
                sx={{ my: 2, color: 'blue', display: 'block' }}
              >
                Product List
              </Button>

               <Button
                key="paymentList"
                variant='outlined'
                onClick={handlePaymentNavMenu}
                sx={{ my: 2, color: 'blue', display: 'block' }}
              >
                Payments
              </Button>

              <Button
                key="orderList"
                variant='text'
                onClick={handleOrderNavMenu}
                sx={{ my: 2, color: 'blue', display: 'block' }}
              >
                Orders
              </Button>

          </Box>


          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="Profile"  />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: '45px' }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {settings.map((setting) => (
                <MenuItem key={setting} onClick={handleCloseUserMenu}>
                  <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
     
    </AppBar>
     <Outlet />
     </ThemeProvider>
  );
}
export default ResponsiveAppBar;


  // {pages.map((page) => (
  //               <MenuItem key={page} onClick={handleCloseNavMenu}>
  //                 <Typography sx={{ textAlign: 'center' }}>{page}</Typography>
  //               </MenuItem>
  //             ))}