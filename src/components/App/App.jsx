import React from 'react';
import styled from 'styled-components';

import GlobalStyles from '../GlobalStyles/GlobalStyles.js';

import { COLORS } from '../../constants.js';
import { generateRandomCode, addResaurantID, getSessionData, requestData } from '../../utils.js';
import { data } from '../../testData.js';

import Header from '../Header/Header.jsx';
import Card from '../Card/Card.jsx';
import Buttons from '../Buttons/Buttons.jsx';

import { AnimatePresence } from 'motion/react';


// -------- FIREBASE -----------------------------------------------------------------------------------------------------

import { initializeApp } from "firebase/app";
import { getDatabase, ref, update, get } from "firebase/database";

// -------- FIREBASE -----------------------------------------------------------------------------------------------------




function App() {

// -------- API ----------------------------------------------------------------------------------------------------------

  const [coordinates, setCoordinates] = React.useState([40.082230, -75.657341]) // these can't be hard coded in the final version

// -------- API ----------------------------------------------------------------------------------------------------------



  // comment for the API
  // const [cardData, setCardData] = React.useState(data) // GET TEST DATA - Temporary


  // uncomment for the API
  const [cardData, setCardData] = React.useState([])
  


// -------- FIREBASE -----------------------------------------------------------------------------------------------------

  const [sessionID, setSessionID] = React.useState('')
  const [userID, setUserID] = React.useState('')

  const [sessionData, setSessionData] = React.useState([])
  const [database, setDatabase] = React.useState()

// -------- FIREBASE -----------------------------------------------------------------------------------------------------



React.useEffect(() => {

  // uncomment for the API
  // if this doesn't work, put the function from utils back here
  requestData(coordinates[0], coordinates[1], setCardData, 10000, 20)


// -------- FIREBASE -----------------------------------------------------------------------------------------------------

  const firebaseConfig = {
    apiKey: "AIzaSyBoDcOSgYZZAZ26gxhOPlYVq078jHK5-B4", // this needs hidden somewhere
    authDomain: "food-tinder-49a7e.firebaseapp.com",
    authDomain: "https://food-tinder-49a7e-default-rtdb.firebaseio.com/",
    projectId: "food-tinder-49a7e",
    storageBucket: "food-tinder-49a7e.firebasestorage.app",
    messagingSenderId: "196865324081",
    appId: "1:196865324081:web:a11781b66e3be58a699110",
    measurementId: "G-2LTB9DSQEN"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  setDatabase(getDatabase(app));

    
  // if (theCurrentUrl == hasACodeAlready) {
  //   setSessionID(theCode)
  // } else {
  setSessionID(generateRandomCode(8)) // this should only run when there isn't already one in the site URL
  // }

  setUserID(generateRandomCode(8))

// -------- FIREBASE -----------------------------------------------------------------------------------------------------
}, [])



  // to determine which button
  const [liked, setLiked] = React.useState(0) // might be able to remove this by referencing usePresenceData() or direction

  // to determind which direction on button press
  const [direction, setDirection] = React.useState(0)


  function nextCard(dir) {
    setDirection(dir)
    setCardData(cardData.slice(1))
    if (dir > 0) {
      addResaurantID(database, sessionID, userID, cardData[0].id)
      console.log('Resaurant liked:', cardData[0].id)
    }
  }

  return (
    <>
      <Wrapper>
        <Header 
          sessionID={sessionID}
        />
        <Cards>
          <AnimatePresence custom={direction}>
            {cardData.map((restaurant, index) => {
              return <Card
                // uncomment for API
                key={restaurant.Eg.id}
                // key={restaurant.id} // comment for API
                // uncomment for API
                {...restaurant.Eg}
                // {...restaurant} // comment for API
                index={index}
                setLiked={setLiked}
                nextCard={nextCard}
              />
            }).slice(0, 2).reverse()}
          </AnimatePresence>
        </Cards>
        <Buttons
          liked={liked}
          nextCard={nextCard}
        />
      </Wrapper>
      <GlobalStyles />
    </>
  )
}


const Wrapper = styled.div`
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const Cards = styled.div`
  flex: 1;
  position: relative;
  z-index: 3;
`;




export default App
