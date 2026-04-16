import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { NavLink } from "react-router";

export default function BackArrow() {
  return (
    <div>
      <div>
            <button type="button" style={{ backgroundColor: 'purple', border: '10px', cursor: 'pointer'}}  >
                <NavLink to="/buscarcita" style={{ color: 'white', textDecoration: 'none' }}>
                    <ArrowBackIcon style={{ color: 'white' }}/>
                </NavLink>
            </button>
        </div>
    </div>
  )
}
