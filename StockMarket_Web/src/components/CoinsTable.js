import React, { useEffect, useState } from 'react';
import { CryptoState } from "../CryptoContext";
import axios from 'axios';
import { CoinList } from "../config/api";
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import { Typography, Container, TextField, TableContainer, LinearProgress, TableRow, Table, TableHead, TableCell, TableBody, Paper, Button, Menu, MenuItem, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import Pagination from '@mui/material/Pagination';
import { useNavigate } from 'react-router-dom';

export function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const CoinsTable = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('rank'); // Default sorting by rank ascending
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { currency, symbol } = CryptoState();

  const fetchCoins = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(CoinList(currency));
      setCoins(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCoins();
  }, [currency]);

  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: '#90ee90',  // lightgreen color hex code
      },
    },
  });

  const handleSearch = () => {
    const lowercasedSearch = search.toLowerCase();
    return coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(lowercasedSearch) ||
        coin.symbol.toLowerCase().includes(lowercasedSearch)
    );
  };

  const handleSort = (sortType) => {
    let sortedCoins = [];
    if (sortType === 'name') {
      sortedCoins = [...coins].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType === 'name_desc') {
      sortedCoins = [...coins].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortType === 'rank') {
      sortedCoins = [...coins].sort((a, b) => a.market_cap_rank - b.market_cap_rank);
    } else if (sortType === 'rank_desc') {
      sortedCoins = [...coins].sort((a, b) => b.market_cap_rank - a.market_cap_rank);
    }
    setCoins(sortedCoins);
    setSortBy(sortType);
  };

  // Styled components
  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    backgroundColor: "#16171a",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: "#131111",
    },
    fontFamily: "Montserrat",
  }));

  const StyledPagination = styled(Pagination)(({ theme }) => ({
    "& .MuiPaginationItem-root": {
      color: "#90ee90",
    },
  }));

  const handleCloseErrorDialog = () => {
    window.location.reload();
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <Container style={{ textAlign: "center" }}>
        <Typography
          variant="h4"
          style={{ margin: 18, fontFamily: "Montserrat", color: '#90ee90' }}
        >
          Market Cap
        </Typography>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <TextField
            label="Search"
            variant="outlined"
            style={{ width: "70%", borderColor: "#90ee90" }}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              style: { color: '#90ee90', borderColor: '#90ee90' },
            }}
            InputLabelProps={{
              style: { color: '#90ee90' },
            }}
          />
          <SortMenu handleSort={handleSort} sortBy={sortBy} />
        </div>
        <TableContainer component={Paper}>
          {loading ? (
            <LinearProgress style={{ backgroundColor: "#90ee90" }} />
          ) : (
            <Table>
              <TableHead style={{ backgroundColor: '#90ee90' }}>
                <TableRow>
                  {["Coin", "Price", "High 24h", "Total Volume", "24h Change", "Market Cap"].map((head) => (
                    <TableCell
                      style={{
                        color: "black",
                        fontWeight: "700",
                        fontFamily: "Montserrat",
                      }}
                      key={head}
                      align={head === "Coin" ? "" : "right"}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {handleSearch()
                  .slice((page - 1) * 10, (page - 1) * 10 + 10)
                  .map((row) => {
                    const profit = row.price_change_percentage_24h > 0;
                    return (
                      <StyledTableRow
                        onClick={() => navigate(`/coins/${row.id}`)}
                        key={row.name}
                      >
                        <TableCell
                          component="th"
                          scope="row"
                          style={{
                            display: "flex",
                            gap: 15,
                          }}
                        >
                          <img
                            src={row?.image}
                            alt={row.name}
                            height="50"
                            style={{ marginBottom: 10 }}
                          />
                          <div
                            style={{ display: "flex", flexDirection: "column" }}
                          >
                            <span
                              style={{
                                textTransform: "uppercase",
                                fontSize: 22,
                              }}
                            >
                              {row.symbol}
                            </span>
                            <span style={{ color: "darkgrey" }}>
                              {row.name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell align="right">
                          {symbol}{" "}
                          {numberWithCommas(row.current_price.toFixed(2))}
                        </TableCell>
                        <TableCell align="right">
                          {symbol}{" "}
                          {numberWithCommas(
                            row.high_24h.toString()
                          )}
                        </TableCell>
                        <TableCell align="right">
                          {symbol}{" "}
                          {numberWithCommas(
                            row.total_volume.toString().slice(0, -6)
                          )}
                        </TableCell>
                        <TableCell
                          align="right"
                          style={{
                            color: profit > 0 ? "rgb(14, 203, 129)" : "red",
                            fontWeight: 500,
                          }}
                        >
                          {profit && "+"}
                          {row.price_change_percentage_24h.toFixed(2)}%
                        </TableCell>
                        <TableCell align="right">
                          {symbol}{" "}
                          {numberWithCommas(
                            row.market_cap.toString().slice(0, -6)
                          )}
                          
                        </TableCell>
                      </StyledTableRow>
                    );
                  })}
              </TableBody>
            </Table>
          )}
        </TableContainer>
        <StyledPagination
          count={Math.ceil(handleSearch().length / 10)}
          page={page}
          onChange={(event, value) => {
            setPage(value);
            window.scroll(0, 450);
          }}
          style={{
            padding: 20,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        />
      </Container>
      <Dialog
        open={Boolean(error)}
        onClose={handleCloseErrorDialog}
      >
        <DialogTitle>Error</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Đợi trong giây lát. Network Error: {error}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseErrorDialog} color="primary">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
};

const SortMenu = ({ handleSort, sortBy }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSortByName = () => {
    if (sortBy === 'name') {
      handleSort('name_desc'); // Toggle descending if already sorting by name
    } else {
      handleSort('name'); // Sort by name ascending
    }
    handleClose();
  };

  const handleSortByRank = () => {
    if (sortBy === 'rank') {
      handleSort('rank_desc'); // Toggle descending if already sorting by rank
    } else {
      handleSort('rank'); // Sort by rank ascending
    }
    handleClose();
  };

  return (
    <div>
      <Button
        variant="contained"
        style={{ backgroundColor: '#90ee90', color: 'black' }}
        onClick={handleClick}
      >
        Sort
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem onClick={handleSortByRank}>
          {sortBy === 'rank' ? 'Sort by Rank Desc' : 'Sort by Rank Asc'}
        </MenuItem>
        <MenuItem onClick={handleSortByName}>
          {sortBy === 'name' ? 'Sort by Name Desc' : 'Sort by Name Asc'}
        </MenuItem>
      </Menu>
    </div>
  );
};

export default CoinsTable;
