import { AppBar, Container, MenuItem, Select, Toolbar, Typography } from "@mui/material";
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import { useNavigate } from "react-router-dom";
import { CryptoState } from "../CryptoContext";
import icon from '../assests/icon1.png';

const Header = () => {
    const StyledTypography = styled(Typography)({
        flex: 1,
        color: "lightgreen", 
        fontFamily: "Montserrat",
        fontWeight: "bold",
        cursor: "pointer",
        fontSize: "20px",
        display: "flex",
        alignItems: "center"
    });

    const navigate = useNavigate();

    const { currency, setCurrency } = CryptoState();
    console.log(currency);

    const darkTheme = createTheme({
        palette: {
            mode: 'dark',
        },
    });

    return (
        <ThemeProvider theme={darkTheme}>
            <AppBar color="transparent" position="static">
                <Container>
                    <Toolbar>
                        <div style={{ display: "flex", alignItems: "center", flex: 1, cursor: "pointer" }} onClick={() => navigate("/")}>
                        <img src={icon} alt="icon" style={{ width: "50px", height: "50px", marginRight: 10 }} /> {/* icon */}
                            <StyledTypography><span style={{ color: "gold" }}>Coin</span><span style={{ color: "lightgreen" }}>$ole</span></StyledTypography>
                        </div>
                        <Select
                            variant="outlined"
                            style={{
                                width: 100,
                                height: 40,
                                marginRight: 15,
                            }}
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                        >
                            <MenuItem value={'USD'}>USD</MenuItem>
                            <MenuItem value={'VND'}>VND</MenuItem>
                        </Select>
                    </Toolbar>
                </Container>
            </AppBar>
        </ThemeProvider>
    );
}

export default Header;
