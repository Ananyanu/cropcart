// import React from 'react';
// import { Link } from 'react-router-dom';
// import Box from '@mui/material/Box';
// import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import Typography from '@mui/material/Typography';
// import CardActionArea from '@mui/material/CardActionArea';
// import CardMedia from '@mui/material/CardMedia';
// import IconButton from '@mui/material/IconButton';
// import Button from '@mui/material/Button';
// import ShareIcon from '@mui/icons-material/Share';

// function Home() {
//   const cards = [
//     {
//       id: 1,
//       title: 'Tomatoes',
//       description: 'Fresh and naturally ripened tomatoes direct from farmers.',
//       image: 'https://i.pinimg.com/736x/83/99/b1/8399b1c35342c25e241e2fbb3e688b81.jpg',
//     },
//     {
//       id: 2,
//       title: 'Dried Fruits & Nuts',
//       description: 'Enjoy the natural goodness of premium-quality dried fruits and crunchy nuts.',
//       image: 'https://i.pinimg.com/736x/41/91/28/419128c0a89dadebae694be1780b56dd.jpg',
//     },
//     {
//       id: 3,
//       title: 'Turmeric',
//       description: 'Bright, golden, and aromatic turmeric powder.',
//       image: 'https://i.pinimg.com/736x/b3/9d/1c/b39d1c68e5137842cd01c9c1a40d1b82.jpg',
//     },
//   ];

//   return (
//     <div style={{ textAlign: "center", paddingTop: "0" }}>
//       <section style={heroSection}>
//         <div style={overlay}></div>

//         <div style={heroContent}>
//           <h1>Buy Fresh, Buy Direct</h1>
//           <h1>From Farmers</h1>
//           <div style={{ marginTop: 20 }}>
//             <Link to="/signup" style={btnStyle}>Shop Now</Link>
//           </div>

//           <Box
//             sx={{
//               width: '100%',
//               marginTop: 5,
//               display: 'grid',
//               gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//               gap: 2,
//               maxWidth: '900px',
//               marginX: 'auto',
//             }}
//           >
//             {cards.map((card) => (
//               <Card key={card.id} sx={{ backgroundColor: '#eee1c6ff' }}>
             
//                 <CardActionArea>
//                   <CardMedia
//                     component="img"
//                     height="250"
//                     image={card.image}
//                     alt={card.title}
//                   />
//                   <CardContent>
//                     <Typography variant="h5" component="div">
//                       {card.title}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {card.description}
//                     </Typography>
//                   </CardContent>
//                 </CardActionArea>

               
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 2, pb: 1 }}>
//                   <IconButton aria-label="share">
//                     <ShareIcon />
//                   </IconButton>
//                   <Button size="small">View</Button>
//                 </Box>
//               </Card>
//             ))}
//           </Box>
//         </div>
//       </section>
//     </div>
//   );
// }

// const heroSection = {
//   position: "relative",
//   minHeight: "100vh",
//   backgroundImage: "url('https://i.pinimg.com/1200x/0a/e0/71/0ae071155a7c996fcc87a25d340d1eeb.jpg')",
//   backgroundSize: "cover",
//   backgroundPosition: "center",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "margintop",
//   textAlign: "center",
//   color: "#7b3f00",
//   padding: "40px 20px",
// };

// const overlay = {
//   position: "absolute",
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: "rgba(0, 0, 0, 0.4)",
//   zIndex: 1,
// };

// const heroContent = {
//   position: "relative",
//   zIndex: 2,
//   width: "100%",
// };

// const btnStyle = {
//   display: "inline-block",
//   padding: "10px 20px",
//   margin: "20px 0",
//   background: "#80461b",
//   color: "#fff",
//   borderRadius: 6,
//   textDecoration: "none",
// };

// export default Home;



import React from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import CardMedia from '@mui/material/CardMedia';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import ShareIcon from '@mui/icons-material/Share';

function Home() {
  const cards = [
    {
      id: 1,
      title: 'Tomatoes',
      description: 'Fresh and naturally ripened tomatoes direct from farmers.',
      image: 'https://i.pinimg.com/1200x/02/bc/d1/02bcd115dc64aafcdfb32c8d88c131c2.jpg',
    },
    {
      id: 2,
      title: 'Dried Fruits & Nuts',
      description: 'Enjoy the natural goodness of premium-quality dried fruits and crunchy nuts.',
      image: 'https://i.pinimg.com/736x/41/91/28/419128c0a89dadebae694be1780b56dd.jpg',
    },
    {
      id: 3,
      title: 'Turmeric',
      description: 'Bright, golden, and aromatic turmeric powder.',
      image: 'https://i.pinimg.com/736x/b3/9d/1c/b39d1c68e5137842cd01c9c1a40d1b82.jpg',
    },
    {
      id: 4,
      title: 'Coconut Oil',
      description: 'Pure, natural,traditionally extracted coconut oil',
      image: 'https://i.pinimg.com/736x/6a/10/9f/6a109fc8f2f3c1371a55126d6d1f98aa.jpg',
    },
  ];

  return (
    <div style={{ textAlign: "center", paddingTop: "0" }}>
      <section style={heroSection}>
        <div style={overlay}></div>

        <div style={heroContent}>
          <h1><i>Welcome to Crop-Cart!</i></h1>
          <h2><i>Curating nature's best for you..! </i></h2>
          
          <div style={{ marginTop: 20 }}>
            <Link to="/signup" style={btnStyle}>Shop Now</Link>
          </div>

          <Box
            sx={{
              width: '100%',
              marginTop: 5,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)', // fixed 4 columns
              gap: 3,
              maxWidth: '1200px', // enough space for 4 cards
              marginX: 'auto',
            }}
          >
            {cards.map((card) => (
              <Card key={card.id} sx={{ backgroundColor: '#eee1c6ff' }}>
                <CardActionArea>
                  <CardMedia
                    component="img"
                    height="250"
                    image={card.image}
                    alt={card.title}
                  />
                  <CardContent>
                    <Typography variant="h5" component="div">
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 2, pb: 1 }}>
                  <IconButton aria-label="share">
                    <ShareIcon />
                  </IconButton>
                  <Button size="small">View</Button>
                </Box>
              </Card>
            ))}
          </Box>
        </div>
      </section>
    </div>
  );
}

const heroSection = {
  position: "relative",
  minHeight: "100vh",
  backgroundColor:"#F5F5DC",
  display: "flex",
  justifyContent: "center",
  alignItems: "margintop",
  textAlign: "center",
  color: "white",
  padding: "40px 20px",
};

const overlay = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.4)",
  zIndex: 1,
};

const heroContent = {
  position: "relative",
  zIndex: 2,
  width: "100%",
};

const btnStyle = {
  display: "inline-block",
  padding: "10px 20px",
  margin: "20px 0",
  background: "#4a2c2a",
  color: "#fff",
  borderRadius: 6,
  textDecoration: "none",
};

export default Home;

