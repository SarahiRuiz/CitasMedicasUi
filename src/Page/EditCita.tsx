import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { Typography } from "@mui/material";
import doctorTeam from "../assets/doctor_Team.jpg";
import BackArrow from './../Elements/BackArrow';
import { NavLink } from "react-router";

const medicos = [
  {
    value: 'Dr. Smith',
  },
  {
    value: 'Dr. Johnson',
  },
  {
    value: 'Dr. Williams',
  },
  {
    value: 'Dr. Brown',
  },
];

export default function EditCita() {
  return (

    <div>
        <BackArrow/>
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundImage: `url(${doctorTeam})`,
            backgroundSize: 'cover',
          }}>
            <div style={{backgroundColor: '#f9dafb', padding: '20px', borderRadius: '10px', marginTop: '50px', opacity: 0.9}}>
                <h1 style={{backgroundColor: 'purple', padding: '20px', borderRadius: '10px', marginTop: '50px', opacity: 0.9}}>Actualizar Cita</h1>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                <div>
                    <Typography variant="h6">Motivo:</Typography>
                    <TextField
                        id="outlined-multiline-static"
                        label="Multiline"
                        multiline
                        rows={4}
                        defaultValue="Default Value"
                        disabled
                        />
                </div>
                <div>
                    <Typography variant="h6">Medico</Typography>
                    <Box
                        component="form"
                        sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
                        noValidate
                        autoComplete="off"
                        >
                        <div>
                            <TextField
                            id="outlined-select-medico"
                            select
                            label="Select"
                            defaultValue="Medico"
                            helperText="Seleciona el medico de tu preferencia"
                            disabled
                            >
                            {medicos.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                {option.value}
                                </MenuItem>
                            ))}
                            </TextField>
                        </div>
                    </Box>
                    <div>
                    // Calendario
                    </div>
                </div>
                <br />
                <div>
                    <button type="button" style={{backgroundColor: 'purple', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer'}}>
                        <NavLink to="/buscarcita" style={{ color: 'white', textDecoration: 'none' }}>
                            Actualizar
                        </NavLink>
                    </button>
                    <br />
                    <button type="button" style={{backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer'}}>Reset</button>
                </div>
                </div>
            </div>
        </div>
    </div>
  )
}
