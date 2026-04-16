import { TextField, Typography } from "@mui/material";
import doctorTeam from "../assets/doctor_Team.jpg";
import { NavLink } from "react-router";


export default function LoginPage() {
  return (
    
    <div>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundImage: `url(${doctorTeam})`,
        backgroundSize: 'cover',
        height: '500px'
      }}>
        <div style={{
          backgroundColor: '#f9dafb', 
          padding: '20px', 
          borderRadius: '10px', 
          marginTop: '50px', 
          opacity: 0.9,
          }}>
          <div>
            <Typography variant="h6">Correo:</Typography>
            <TextField id="outlined-basic" label="Correo" variant="outlined" />
          </div>
          
          <div>
            <Typography variant="h6">Contraseña:</Typography>
            <TextField
              id="outlined-password-input"
              label="Password"
              type="password"
              autoComplete="current-password"
            />
          </div>
          <br />
          <div>
            <button 
              type="button"
              style={{backgroundColor: 'purple', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer'}}>
                <NavLink to="/buscarcita" style={{ color: 'white', textDecoration: 'none' }}>
                  Iniciar Sesión
                </NavLink>
                </button>
            <br />
            <button type="button" style={{backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer'}}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  )
}
