import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import Carousel from './Carousel';
const Banner = () => {
  return (
    <Box
      style={{
        backgroundImage: "url(./banner2.jpg)",
      }}
    >
      <Container
        style={{
          height: 400,
          display: "flex",
          flexDirection: "column",
          paddingTop: 25,
          justifyContent: "space-around",
        }}
      >
        <Box
        style={{
          display: "flex",
          height: "40%",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "center",
        }}
        >
          <Typography 
          variant='h2'
          style={{
            fontWeight: "bold",
            marginBottom: 15,
            fontFamily: "Montserrat",
            fontSize: "100px",
          }}
          >
          <span style={{ color: "gold" }}>Coin</span><span style={{ color: "lightgreen" }}>$ole</span>
        </Typography>
        <Typography
        variant='subtitle2'
        style={{
          color: "darkgrey",
          textTransform: "capitalize",
          fontFamily: "Montserrat",
          fontSize: "30px",
        }}>
          <span style={{ color: "lightgreen" }}>Control</span> Your <span style={{ color: "gold" }}>Coins</span> Wisely
        </Typography>

        </Box>
        
        {/* Content here */}
        
      </Container>
      <Carousel/>
    </Box>
  );
};
export default Banner;
