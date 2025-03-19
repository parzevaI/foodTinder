// Utility Functions
import { getDatabase, ref, update, get, remove } from "firebase/database";

export function range(start, end, step = 1) {
  let output = [];

  if (typeof end === 'undefined') {
    end = start;
    start = 0;
  }

  for (let i = start; i < end; i += step) {
    output.push(i);
  }

  return output;
}


export function formatPrice(priceLevel) {
  if (priceLevel == 'INEXPENSIVE') {
    return '$'
  } else if (priceLevel == 'MODERATE') {
    return '$$'
  } else if (priceLevel == 'EXPENSIVE') {
    return '$$$'
  } else if (priceLevel == 'VERY EXPENSIVE') {
    return '$$$$'
  } else {
    return ''
  }
}


export function generateRandomCode(length) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}






// -------- FIREBASE -------------------------------------------------------------------------------------------------

// Push Data to Database -------------
export async function addResaurantID(database, sessionID, userID, placeID) {
  const userRef = ref(database, `${sessionID}/${userID}`)

  try {
    const snapshot = await get(userRef)
    const currentPlaceIDs = snapshot.exists() ? snapshot.val() : []

    const updatedPlaceIDs = [...currentPlaceIDs, placeID]

    const updates = {}
    updates[`${sessionID}/${userID}`] = updatedPlaceIDs
    await update(ref(database), updates)

  } catch (error) {
    console.error("error adding Place ID:", error)
  }
}
// -----------------------------------

// Get Data from Database ------------
export async function getSessionData(database, sessionID) {
  const sessionRef = ref(database, sessionID)
  try {
    const snapshot = await get(sessionRef)
    setSessionData(snapshot.val())
    // console.log(snapshot.val())
  } catch (error) {
    console.error("error adding Place ID:", error)
  }
}
// -----------------------------------

// Clear All Data from Database ------
export async function clearDatabase(database) {
  const snapshot = await get(database);

  if (snapshot.exists()) {
    snapshot.forEach((childSnapshot) => {
      clearDatabase(childSnapshot.ref); // Recursive call for child nodes
    });
    remove(database); // Delete the current node after processing children
  }
}
// -----------------------------------

// -------- FIREBASE ------------------------------------------------------------------------------------------------






// -------- API -----------------------------------------------------------------------------------------------------

export async function requestData(lon, lat, setCardData, radius, count) {
  // getClientCoordinates()

  const { Place, SearchNearbyRankPreference } = await google.maps.importLibrary(
    "places",
  );
  // Restrict within the map viewport.
  let center = new google.maps.LatLng(lon, lat);
  const request = {
    // required parameters
    fields: ["displayName", "id", "formattedAddress", "photos", "priceLevel", "rating", "primaryTypeDisplayName"],
    locationRestriction: {
      center: center,
      radius: radius,
    },
    // optional parameters
    includedPrimaryTypes: ["restaurant"],
    maxResultCount: count,
    rankPreference: SearchNearbyRankPreference.POPULARITY,
    language: "en-US",
    region: "us",
  };

  const { places } = await Place.searchNearby(request);

  if (places.length) {

    setCardData(places)

  } else {

    console.log("No results");
  }
}

// -------- API -----------------------------------------------------------------------------------------------------






// -------- GET LOCATION --------------------------------------------------------------------------------------------

function getClientCoordinates() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(setPosition, showError);
  } else {
    console.error("Geolocation is not supported by this browser.");
  }
}

function setPosition(position) {
  setCoordinates(
    position.coords.latitude,
    position.coords.longitude
  )
  console.log("Latitude: " + latitude + ", Longitude: " + longitude);
}

function showError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      console.error("User denied the request for Geolocation.");
      break;
    case error.POSITION_UNAVAILABLE:
      console.error("Location information is unavailable.");
      break;
    case error.TIMEOUT:
      console.error("The request to get user location timed out.");
      break;
    case error.UNKNOWN_ERROR:
      console.error("An unknown error occurred.");
      break;
  }
}

// -------- GET LOCATION --------------------------------------------------------------------------------------------




