// Estados de Estados Unidos y sus ciudades principales (la lista se puede ampliar;
// al agregar una iglesia también se puede escribir una ciudad que no esté aquí).
// Los nombres de los estados van en español; ninguno se repite con los de México.
window.EEUU = {
  "Alabama": ["Birmingham", "Montgomery", "Mobile", "Huntsville", "Tuscaloosa"],
  "Alaska": ["Anchorage", "Fairbanks", "Juneau"],
  "Arizona": ["Phoenix", "Tucson", "Mesa", "Chandler", "Glendale", "Scottsdale", "Yuma", "Nogales", "Flagstaff"],
  "Arkansas": ["Little Rock", "Fort Smith", "Fayetteville", "Springdale", "Rogers"],
  "California": ["Los Ángeles", "San Diego", "San José", "San Francisco", "Fresno", "Sacramento", "Long Beach", "Oakland", "Bakersfield", "Anaheim", "Santa Ana", "Riverside", "San Bernardino", "Stockton", "Chula Vista", "Oxnard", "Salinas", "Modesto", "Santa Bárbara", "El Centro", "Calexico"],
  "Carolina del Norte": ["Charlotte", "Raleigh", "Greensboro", "Durham", "Winston-Salem", "Fayetteville"],
  "Carolina del Sur": ["Columbia", "Charleston", "Greenville", "Myrtle Beach"],
  "Colorado": ["Denver", "Colorado Springs", "Aurora", "Pueblo", "Fort Collins", "Greeley", "Grand Junction"],
  "Connecticut": ["Bridgeport", "Hartford", "New Haven", "Stamford", "Waterbury", "Danbury"],
  "Dakota del Norte": ["Fargo", "Bismarck", "Grand Forks"],
  "Dakota del Sur": ["Sioux Falls", "Rapid City"],
  "Delaware": ["Wilmington", "Dover", "Georgetown"],
  "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville", "Hialeah", "Fort Lauderdale", "West Palm Beach", "Kissimmee", "Homestead", "Fort Myers", "Naples", "Tallahassee", "Immokalee"],
  "Georgia": ["Atlanta", "Savannah", "Augusta", "Columbus", "Macon", "Dalton", "Gainesville"],
  "Hawái": ["Honolulu", "Hilo", "Kailua"],
  "Idaho": ["Boise", "Nampa", "Idaho Falls", "Twin Falls"],
  "Illinois": ["Chicago", "Aurora", "Joliet", "Rockford", "Elgin", "Waukegan", "Cicero", "Springfield"],
  "Indiana": ["Indianápolis", "Fort Wayne", "Evansville", "South Bend", "Gary"],
  "Iowa": ["Des Moines", "Cedar Rapids", "Davenport", "Sioux City"],
  "Kansas": ["Wichita", "Kansas City", "Topeka", "Dodge City", "Garden City"],
  "Kentucky": ["Louisville", "Lexington", "Bowling Green"],
  "Luisiana": ["Nueva Orleans", "Baton Rouge", "Shreveport", "Lafayette"],
  "Maine": ["Portland", "Bangor", "Lewiston"],
  "Maryland": ["Baltimore", "Silver Spring", "Gaithersburg", "Hyattsville", "Frederick"],
  "Massachusetts": ["Boston", "Worcester", "Springfield", "Lawrence", "Lowell", "Chelsea"],
  "Míchigan": ["Detroit", "Grand Rapids", "Lansing", "Ann Arbor", "Holland"],
  "Minnesota": ["Mineápolis", "Saint Paul", "Rochester", "Duluth"],
  "Misisipi": ["Jackson", "Gulfport", "Biloxi"],
  "Misuri": ["Kansas City", "San Luis", "Springfield"],
  "Montana": ["Billings", "Missoula", "Great Falls"],
  "Nebraska": ["Omaha", "Lincoln", "Grand Island"],
  "Nevada": ["Las Vegas", "Henderson", "Reno", "North Las Vegas"],
  "Nueva Jersey": ["Newark", "Jersey City", "Paterson", "Elizabeth", "Union City", "Passaic", "Trenton", "Camden"],
  "Nueva York": ["Nueva York (Manhattan)", "El Bronx", "Brooklyn", "Queens", "Staten Island", "Buffalo", "Rochester", "Yonkers", "Albany", "Long Island"],
  "Nuevo Hampshire": ["Manchester", "Nashua", "Concord"],
  "Nuevo México": ["Albuquerque", "Las Cruces", "Santa Fe", "Rio Rancho", "Roswell", "Farmington"],
  "Ohio": ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Dayton"],
  "Oklahoma": ["Oklahoma City", "Tulsa", "Norman", "Lawton"],
  "Oregón": ["Portland", "Salem", "Eugene", "Hillsboro", "Woodburn", "Medford"],
  "Pensilvania": ["Filadelfia", "Pittsburgh", "Allentown", "Reading", "Lancaster", "Hazleton"],
  "Rhode Island": ["Providence", "Pawtucket", "Central Falls"],
  "Tennessee": ["Nashville", "Memphis", "Knoxville", "Chattanooga"],
  "Texas": ["Houston", "San Antonio", "Dallas", "Austin", "El Paso", "Fort Worth", "Arlington", "Corpus Christi", "Laredo", "Brownsville", "McAllen", "Edinburg", "Harlingen", "Lubbock", "Amarillo", "Midland", "Odessa", "Del Rio", "Eagle Pass"],
  "Utah": ["Salt Lake City", "West Valley City", "Provo", "Ogden"],
  "Vermont": ["Burlington", "Montpelier"],
  "Virginia": ["Virginia Beach", "Richmond", "Norfolk", "Arlington", "Alexandria", "Manassas", "Harrisonburg"],
  "Virginia Occidental": ["Charleston", "Huntington", "Morgantown"],
  "Washington": ["Seattle", "Spokane", "Tacoma", "Yakima", "Pasco", "Kennewick", "Wenatchee"],
  "Washington D. C.": ["Washington D. C."],
  "Wisconsin": ["Milwaukee", "Madison", "Green Bay", "Racine", "Kenosha"],
  "Wyoming": ["Cheyenne", "Casper"],
  "Puerto Rico": ["San Juan", "Bayamón", "Carolina", "Ponce", "Caguas", "Mayagüez", "Arecibo"],
};

// Países disponibles, con su código para los mapas
window.PAISES = {
  "México": { estados: window.MEXICO || {}, codigo: "mx" },
  "Estados Unidos": { estados: window.EEUU, codigo: "us" },
};
// País de una iglesia: se deduce del estado (los nombres no se repiten entre países)
window.paisDe = ig => {
  for (const [p, d] of Object.entries(window.PAISES)) if (ig && d.estados[ig.estado]) return p;
  return (ig && ig.pais) || "México";
};
