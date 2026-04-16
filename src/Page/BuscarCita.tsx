import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { NavLink } from "react-router";
import doctorTeam from "../assets/doctor_Team.jpg";
import AgendarCitaLink from '../Elements/AgendarCitaLink';


const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

function createData(
  id: number,
  date: string,
  time: string,
  status: string,
  reason: string,
  doctor: string
) {
  return { id, date, time, status, reason, doctor };
}


const rows = [
  createData(1,'15/04/2026', '10:00 AM', 'Confirmado', 'Dolor de Cabeza', 'Dr. Smith'),
  createData(2,'16/04/2026', '11:00 AM', 'Pendiente', 'Fiebre', 'Dr. Johnson'),
  createData(3,'17/04/2026', '09:30 AM', 'Cancelado', 'Dolor de Estómago', 'Dr. Brown'),
  createData(4,'18/04/2026', '02:00 PM', 'Confirmado', 'Resfriado', 'Dr. Davis'),
  createData(5,'19/04/2026', '01:00 PM', 'Pendiente', 'Dolor de Garganta', 'Dr. Wilson'),
];

export default function BuscarCita() {
  return (
    <>
    <br/>
    <AgendarCitaLink/>
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundImage: `url(${doctorTeam})`,
        backgroundSize: 'cover',
        height: '500px'
      }}>
        <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700, opacity: 0.9 }} aria-label="customized table">
            <TableHead sx={{backgroundColor: '#f9dafb'}} >
            <TableRow sx={{backgroundColor: '#f9dafb'}}>
                <StyledTableCell> ID </StyledTableCell>
                <StyledTableCell align="right">Fecha</StyledTableCell>
                <StyledTableCell align="right">Hora</StyledTableCell>
                <StyledTableCell align="right">Status</StyledTableCell>
                <StyledTableCell align="right">Motivo</StyledTableCell>
                <StyledTableCell align="right">Medico</StyledTableCell>
                <StyledTableCell align="right">Acciones</StyledTableCell>
            </TableRow>
            </TableHead>
            <TableBody sx={{ minWidth: 700, bgcolor: '#f9dafb'}} aria-label="customized table">
            {rows.map((row) => (
                <StyledTableRow key={row.id}>
                <StyledTableCell component="th" scope="row">
                    {row.id}
                </StyledTableCell>
                <StyledTableCell align="right">{row.date}</StyledTableCell>
                <StyledTableCell align="right">{row.time}</StyledTableCell>
                <StyledTableCell align="right">{row.status}</StyledTableCell>
                <StyledTableCell align="right">{row.reason}</StyledTableCell>
                <StyledTableCell align="right">{row.doctor}</StyledTableCell>
                <StyledTableCell align="right">
                    <button type="button" style={{backgroundColor: 'purple', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer'}}>
                        <NavLink to="/editarcita" style={{ color: 'white', textDecoration: 'none' }}>
                            Editar
                        </NavLink>
                    </button>
                    <button type="button" style={{backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer'}}>Eliminar</button>
                </StyledTableCell>
                </StyledTableRow>
            ))}
            </TableBody>
        </Table>
        </TableContainer>
      </div>
    </>
  );
}
