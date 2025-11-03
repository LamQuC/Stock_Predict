import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Homepage from './Pages/Homepage';
import CoinPage from './Pages/CoinPage';
import ForexWidget from './Pages/ForexWidget';
import { styled } from '@mui/material/styles';
import SW from './Pages/SW';
const StyledApp = styled('div')`
  background-color: #14161a;
  color: white;
  min-height: 100vh;
`;

function App() {
  return (
    <BrowserRouter>
      <StyledApp>
        <Header/>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/coins/:id" element={<CoinPage />} />
          <Route path="/saved" element={<ForexWidget/>} />
          <Route path="/SW" element={<SW/>} />
        </Routes>
      </StyledApp>
    </BrowserRouter>
  );
}

export default App;


