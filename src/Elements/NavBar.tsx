import { AppBar, Typography, Toolbar } from "@mui/material";

export default function NavBar() {
  return (
    <div>
      <AppBar position="static" sx={{
        backgroundColor: 'purple',
      }}>
        <Toolbar variant="dense" sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              color: 'black',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            Sistema de Citas
          </Typography>
        </Toolbar>
    </AppBar>
  </div>
  )
}
