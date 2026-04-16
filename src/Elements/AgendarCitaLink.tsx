import { NavLink } from "react-router";
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

export default function AgendarCitaLink() {
  return (
    <div>
      <button type="button" style={{ backgroundColor: 'purple', border: '10px', cursor: 'pointer'}}  >
              <NavLink to="/agendarcita" style={{ color: 'white', textDecoration: 'none' }}>
                  Agendar Nueva Cita
                  <LocalHospitalIcon style={{ color: 'white', marginLeft: '5px' }}/>
              </NavLink>
          </button>
    </div>
  )
}
