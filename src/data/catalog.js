const nasa = (path) => 'https://science.nasa.gov/' + path;
const A = '/assets/';
export const planetHistory = {
  mercury: ['Known since antiquity','Mercury has been observed for thousands of years. Mariner 10 returned the first close-up spacecraft images in 1974.','About 4.5 billion years'],
  venus: ['Known since antiquity','Venus has been recorded by ancient observers. Mariner 2 made the first successful planetary flyby in 1962.','About 4.5 billion years'],
  earth: ['Recognized as a planet in the modern model in 1543','Earth has no discovery date. Copernicus published his heliocentric model in 1543, placing Earth among the planets orbiting the Sun.','About 4.54 billion years'],
  mars: ['Known since antiquity','Mars has been visible to observers for thousands of years. Mariner 4 returned the first close-up images in 1965.','About 4.5 billion years'],
  jupiter: ['Known since antiquity','Jupiter was familiar to ancient observers. Galileo observed four of its largest moons in 1610.','About 4.5 billion years'],
  saturn: ['Known since antiquity','Saturn was visible to ancient astronomers. Galileo first observed its unusual shape through a telescope in 1610.','About 4.5 billion years'],
  uranus: ['Discovered in 1781','William Herschel identified Uranus in telescopic observations. It was later recognized as a planet.','About 4.5 billion years'],
  neptune: ['Discovered in 1846','Johann Galle and Heinrich d’Arrest observed Neptune following mathematical predictions of its position.','About 4.5 billion years']
};
const planetDetails = {
  mercury: ['Rocky terrestrial planet','No moons','Surface temperatures range from about −180 °C at night to 430 °C during the day.'],
  venus: ['Rocky terrestrial planet','No moons','The dense atmosphere drives surface temperatures to about 465 °C.'],
  earth: ['Rocky terrestrial planet','Moon','Earth’s surface has an average temperature of about 15 °C.'],
  mars: ['Rocky terrestrial planet','Phobos and Deimos','Mars has a cold surface, averaging roughly −65 °C.'],
  jupiter: ['Gas giant','Io, Europa, Ganymede and Callisto','Jupiter has no solid surface. Temperatures near the cloud tops are roughly −145 °C.'],
  saturn: ['Gas giant','Titan and Enceladus','Saturn has no solid surface. Its upper atmosphere is extremely cold.'],
  uranus: ['Ice giant','Miranda, Ariel, Umbriel, Titania and Oberon','Methane in the atmosphere contributes to its blue-green appearance.'],
  neptune: ['Ice giant','Triton','Neptune has a cold upper atmosphere with powerful winds.']
};
const planet = (id, name, description, diameter, mass, gravity, orbit, rotation, distance, atmosphere, extra = {}) => ({
  id, name, category: 'solar', type: 'Planet', image: A + 'planets/' + id + '.jpg',
  source: nasa(id + '/' + (['venus','jupiter','neptune'].includes(id)?id+'-facts/':'facts/')), credit: 'NASA / JPL-Caltech',
  description, facts: { Diameter: diameter, Mass: mass, 'Surface gravity': gravity, 'Orbital period': orbit,
    'Rotation period': rotation, 'Mean distance from Sun': distance, Atmosphere: atmosphere,
    Classification:planetDetails[id][0], 'Notable moons':planetDetails[id][1] }, temperatureNote:planetDetails[id][2], ...extra
});

export const objects = [
  { id:'sun', name:'Sun', category:'solar', type:'G-type main-sequence star', image:A+'stars/sun.jpg',
    credit:'NASA / SDO', source:nasa('sun/facts/'), description:'The star at the center of our solar system supplies the light and heat that make life on Earth possible.',
    facts:{'Spectral type':'G2 V','Mass':'1 solar mass','Radius':'696,000 km','Surface temperature':'About 5,500 °C','Distance from Earth':'About 1 AU'} },
  planet('mercury','Mercury','The smallest planet in our solar system has a cratered surface and extreme day-to-night temperatures.','4,879 km','3.30 × 10²³ kg','3.7 m/s²','88 Earth days','58.6 Earth days','0.39 AU','Thin exosphere'),
  planet('venus','Venus','A thick, carbon dioxide atmosphere traps heat on the surface of Earth’s closest planetary neighbor.','12,104 km','4.87 × 10²⁴ kg','8.9 m/s²','225 Earth days','243 Earth days, retrograde','0.72 AU','Carbon dioxide'),
  planet('earth','Earth','Our ocean-covered home is the only world known to support life. Its atmosphere, oceans and active geology interact to shape a remarkably dynamic planet.','12,756 km','5.97 × 10²⁴ kg','9.8 m/s²','365.25 days','23.9 hours','1 AU','Nitrogen and oxygen',{credit:'NASA / Apollo 17 crew', notes:'Earth’s Moon is the only natural satellite it has.'}),
  planet('mars','Mars','A cold desert world with ancient river valleys, polar ice caps and the enormous shield volcano Olympus Mons.','6,792 km','6.42 × 10²³ kg','3.7 m/s²','687 Earth days','24.6 hours','1.52 AU','Carbon dioxide',{notes:'Mars has two known moons, Phobos and Deimos.'}),
  planet('jupiter','Jupiter','The largest planet in the solar system is a gas giant with powerful storms and a vast family of moons.','142,984 km','1.90 × 10²⁷ kg','24.8 m/s²','11.9 Earth years','9.9 hours','5.20 AU','Hydrogen and helium'),
  planet('saturn','Saturn','Saturn is a gas giant surrounded by a bright system of rings made mostly of water ice.','120,536 km','5.68 × 10²⁶ kg','10.4 m/s²','29.5 Earth years','About 10.7 hours','9.58 AU','Hydrogen and helium'),
  planet('uranus','Uranus','This ice giant rotates on its side, giving it unusually long seasons and a distinctive orientation.','51,118 km','8.68 × 10²⁵ kg','8.7 m/s²','84 Earth years','17.2 hours, retrograde','19.2 AU','Hydrogen, helium and methane'),
  planet('neptune','Neptune','A distant ice giant with a deep atmosphere and some of the fastest winds in the solar system.','49,528 km','1.02 × 10²⁶ kg','11.2 m/s²','165 Earth years','About 16 hours','30.1 AU','Hydrogen, helium and methane'),
  {id:'moon',name:'Moon',category:'solar',type:'Natural satellite',image:A+'objects/moon.jpg',credit:'NASA / GSFC',
    source:nasa('moon/facts/'),description:'Earth’s only natural satellite preserves a record of early solar system impacts in its ancient, cratered landscape.',
    facts:{Diameter:'3,475 km',Mass:'7.35 × 10²² kg',Gravity:'1.62 m/s²','Orbital period':'27.3 days','Mean distance from Earth':'384,400 km',Composition:'Rock and metal'}},
  {id:'asteroids',name:'Asteroid Belt',category:'solar',type:'Small-body region',image:null,source:nasa('solar-system/asteroids/'),
    description:'A broad region between Mars and Jupiter containing many rocky bodies left from the early solar system.',facts:{Location:'Between Mars and Jupiter','Notable object':'Ceres',Composition:'Rock, metal and other materials'}},
  {id:'comets',name:'Comets',category:'solar',type:'Small bodies',image:null,source:nasa('solar-system/comets/'),
    description:'Icy bodies that can develop glowing comas and tails as sunlight warms their surfaces.',facts:{Composition:'Ice, dust and rock','Notable example':'Halley’s Comet'}},
  {id:'trappist',name:'TRAPPIST-1',category:'exoplanets',type:'Exoplanet system',image:A+'objects/trappist.jpg',credit:'NASA / JPL-Caltech · artist concept',
    source:nasa('exoplanets/trappist-1/'),description:'Seven roughly Earth-sized planets orbit this ultracool dwarf star. Some lie in the region where liquid water could be possible under suitable conditions.',
    facts:{'Host star':'TRAPPIST-1','Known planets':'7','Discovery method':'Transit','System announcement':'2017','Distance':'About 40 light-years','Life':'No confirmed detection'}},
  {id:'proxima',name:'Proxima Centauri b',category:'exoplanets',type:'Exoplanet',image:null,source:nasa('exoplanets/'),
    description:'A roughly Earth-mass planet orbiting the nearest star to the Sun. Its host’s activity makes surface conditions uncertain.',
    facts:{'Host star':'Proxima Centauri','Discovery method':'Radial velocity','Discovery year':'2016','Orbital period':'About 11.2 days','Habitable zone':'Within the estimated zone'}},
  {id:'kepler',name:'Kepler-186f',category:'exoplanets',type:'Exoplanet',image:null,source:nasa('exoplanets/'),
    description:'An Earth-sized world found in the habitable zone of a cool dwarf star by the Kepler mission.',
    facts:{'Host star':'Kepler-186','Discovery method':'Transit','Discovery year':'2014','Orbital period':'About 130 days','Habitable zone':'Within the estimated zone'}},
  {id:'sirius',name:'Sirius',category:'stars',type:'Binary star system',image:null,source:nasa('universe/stars/'),
    description:'The brightest star in the night sky is a binary system containing a main-sequence star and a white dwarf.',
    facts:{'Distance':'About 8.6 light-years','Components':'Sirius A and Sirius B','Spectral type':'A1 V (Sirius A)'}},
  {id:'crab',name:'Crab Nebula',category:'nebulae',type:'Supernova remnant',image:A+'nebulae/crab.jpg',credit:'NASA / JPL-Caltech',
    source:nasa('universe/'),description:'The expanding remains of a star whose explosion was observed in 1054. A rapidly spinning neutron star lies at its center.',
    facts:{Constellation:'Taurus',Distance:'About 6,500 light-years','Central object':'Crab pulsar'}},
  {id:'orion',name:'Orion Nebula',category:'nebulae',type:'Star-forming nebula',image:A+'nebulae/orion.jpg',credit:'NASA / JPL-Caltech',
    source:nasa('universe/'),description:'A nearby stellar nursery in which young stars illuminate a vast cloud of gas and dust.',
    facts:{Constellation:'Orion',Distance:'About 1,350 light-years',Composition:'Gas and dust'}},
  {id:'carina',name:'Carina Nebula',category:'nebulae',type:'Star-forming nebula',image:A+'backgrounds/carina.jpg',credit:'NASA, ESA, CSA, STScI',
    source:'https://science.nasa.gov/mission/webb/',description:'A vast star-forming region. Webb’s infrared view reveals the landscape known as the Cosmic Cliffs.',
    facts:{Constellation:'Carina',Distance:'About 7,600 light-years',Observation:'Webb near-infrared imaging'}},
  {id:'andromeda',name:'Andromeda Galaxy',category:'galaxies',type:'Spiral galaxy',image:A+'galaxies/andromeda.jpg',credit:'NASA / JPL-Caltech',
    source:nasa('universe/galaxies/'),description:'The large spiral galaxy nearest the Milky Way and a member of our Local Group.',
    facts:{'Galaxy type':'Spiral','Distance':'About 2.5 million light-years','Region':'Local Group'}},
  {id:'milkyway',name:'Milky Way',category:'galaxies',type:'Barred spiral galaxy',image:A+'objects/milkyway.jpg',credit:'NASA / JPL-Caltech',
    source:nasa('universe/galaxies/'),description:'Our home galaxy contains the solar system, along with billions of stars, gas and dust.',
    facts:{'Galaxy type':'Barred spiral','Stellar disk diameter':'About 100,000 light-years','Central black hole':'Sagittarius A*'}},
  {id:'m87',name:'Messier 87',category:'galaxies',type:'Elliptical galaxy',image:A+'objects/m87.jpg',credit:'NASA / JPL-Caltech',
    source:nasa('universe/galaxies/'),description:'A giant elliptical galaxy in the Virgo Cluster with a powerful jet and a central supermassive black hole.',
    facts:{'Galaxy type':'Elliptical','Distance':'About 55 million light-years','Region':'Virgo Cluster'}},
  {id:'sagittarius',name:'Sagittarius A*',category:'blackholes',type:'Supermassive black hole',image:'/assets/objects/blackholes.jpg',credit:'EHT Collaboration · right image',source:'https://eso.org/public/images/eso2208-eht-mwd/',
    description:'The compact object at the center of the Milky Way has a mass of millions of Suns.',
    facts:{Mass:'About 4 million solar masses',Distance:'About 26,000 light-years',Location:'Milky Way center'}},
  {id:'m87bh',name:'M87*',category:'blackholes',type:'Supermassive black hole',image:'/assets/objects/m87-blackhole.jpg',credit:'EHT Collaboration',source:'https://eso.org/public/images/eso1907a/',
    description:'The central black hole of Messier 87 was the subject of the first published black hole shadow image in 2019.',
    facts:{Mass:'About 6.5 billion solar masses',Distance:'About 55 million light-years', 'First image':'2019'}},
  {id:'neutron',name:'Neutron stars',category:'stars',type:'Stellar remnant',image:A+'nebulae/crab.jpg',credit:'NASA / JPL-Caltech · Crab Nebula context',
    source:nasa('universe/stars/'),description:'Extremely dense remnants of some massive stars after a supernova explosion.',
    facts:{Formation:'Core collapse of a massive star',Composition:'Neutron-rich matter'}},
  {id:'webb',name:'James Webb Space Telescope',category:'history',type:'Space observatory',image:A+'missions/webb.jpg',credit:'NASA',
    source:'https://science.nasa.gov/mission/webb/',description:'An infrared space observatory studying the early universe, galaxies, stars and exoplanet atmospheres.',
    facts:{Organization:'NASA / ESA / CSA',Launch:'25 December 2021',Objective:'Infrared astronomy'}},
  {id:'apollo11',name:'Apollo 11',category:'history',type:'Crewed lunar mission',image:A+'missions/apollo.jpg',credit:'NASA',
    source:'https://www.nasa.gov/mission/apollo-11/',description:'The first mission to land people on the Moon, in July 1969.',
    facts:{Organization:'NASA',Launch:'16 July 1969',Crew:'Neil Armstrong, Buzz Aldrin, Michael Collins',Objective:'Crewed lunar landing'}},
  {id:'iss',name:'International Space Station',category:'history',type:'Orbital laboratory',image:A+'missions/iss.jpg',credit:'NASA',
    source:'https://www.nasa.gov/international-space-station/',description:'An international research laboratory assembled in low Earth orbit.',
    facts:{Organization:'NASA, Roscosmos, ESA, JAXA, CSA','First module launch':'20 November 1998',Objective:'Microgravity research'}},
  {id:'web',name:'Cosmic Web',category:'structures',type:'Large-scale structure',image:null,source:nasa('universe/galaxies/'),
    description:'A network of filaments, clusters and voids tracing the large-scale distribution of matter in the universe.',
    facts:{Scale:'Hundreds of millions of light-years',Evidence:'Galaxy surveys and cosmological observations'}},
  {id:'virgo',name:'Virgo Cluster',category:'structures',type:'Galaxy cluster',image:null,source:nasa('universe/galaxies/'),
    description:'A nearby concentration of galaxies in the direction of the constellation Virgo.',
    facts:{Distance:'About 55 million light-years',Composition:'Galaxies and hot intracluster gas'}},
  {id:'observable',name:'Observable Universe',category:'observable',type:'Observable region',image:A+'nebulae/eagle.jpg',credit:'NASA / JPL-Caltech · Eagle Nebula context',
    source:nasa('universe/'),description:'The region from which light has had time to reach us over the history of cosmic expansion.',
    facts:{'Age of universe':'About 13.8 billion years',Boundary:'Limited by the cosmic horizon'}},
  {id:'deepfield',name:'Deep-space fields',category:'deep',type:'Astronomical observation',image:A+'nebulae/eagle.jpg',credit:'NASA / JPL-Caltech · Eagle Nebula',
    source:nasa('mission/hubble/science/'),description:'Long observations of small patches of sky reveal distant galaxies and help astronomers study cosmic history.',
    facts:{Method:'Long-exposure imaging',Purpose:'Study distant galaxies'}}
];

export const universes = [
  {id:'solar',name:'Solar System',image:A+'planets/saturn.jpg',description:'The Sun, planets, moons and smaller worlds of our cosmic neighborhood.'},
  {id:'exoplanets',name:'Exoplanet Systems',image:A+'objects/trappist.jpg',description:'Documented worlds orbiting stars beyond our Sun.'},
  {id:'stars',name:'Stars & Stellar Objects',image:A+'stars/sun.jpg',description:'From our Sun to binary stars and dense stellar remnants.'},
  {id:'galaxies',name:'Galaxies',image:A+'galaxies/andromeda.jpg',description:'Explore vast collections of stars bound together by gravity.'},
  {id:'nebulae',name:'Nebulae',image:A+'backgrounds/carina.jpg',description:'See clouds of gas and dust where stars form and die.'},
  {id:'blackholes',name:'Black Holes',image:null,description:'Investigate regions of extreme gravity and their surroundings.'},
  {id:'deep',name:'Deep Space',image:A+'nebulae/orion.jpg',description:'Look outward through distant observations and cosmic fields.'},
  {id:'observable',name:'Observable Universe',image:A+'nebulae/eagle.jpg',description:'Understand the limits of what light can reveal to us.'},
  {id:'structures',name:'Cosmic Structures',image:null,description:'Trace galaxy clusters and the large-scale cosmic web.'},
  {id:'history',name:'Space Exploration History',image:A+'missions/apollo.jpg',description:'Follow the people and missions that expanded our horizons.'}
];

export const missions = [
  ['Ancient astronomy','Early skywatching','Before 1000 BCE','Observing cycles of the sky','Early cultures recorded and interpreted the movements of celestial bodies.','https://science.nasa.gov/universe/'],
  ['Sputnik 1','Soviet Union','4 October 1957','First artificial satellite','The satellite transmitted radio signals from Earth orbit.','https://www.nasa.gov/history/'],
  ['Vostok 1','Soviet Union','12 April 1961','First human in space','Yuri Gagarin completed an orbit of Earth.','https://www.nasa.gov/history/'],
  ['Apollo 11','NASA','16 July 1969','Crewed lunar landing','Armstrong and Aldrin walked on the Moon while Collins orbited above.','https://www.nasa.gov/mission/apollo-11/','apollo'],
  ['Space Shuttle STS-1','NASA','12 April 1981','First orbital shuttle flight','Columbia tested the reusable Space Shuttle system in orbit.','https://www.nasa.gov/space-shuttle/','shuttle'],
  ['Voyager 1','NASA / JPL','5 September 1977','Explore the outer planets','Voyager returned observations of Jupiter and Saturn and later entered interstellar space.','https://science.nasa.gov/mission/voyager/'],
  ['International Space Station','International partnership','20 November 1998','Orbital research laboratory','The first module began the assembly of a continuously inhabited research station.','https://www.nasa.gov/international-space-station/','iss'],
  ['Mars Exploration Rovers','NASA','2003','Investigate past water on Mars','Spirit and Opportunity examined rocks and landscapes on Mars.','https://science.nasa.gov/mission/mer/'],
  ['Chandrayaan-1','ISRO','22 October 2008','Lunar mapping','The mission contributed to evidence of water molecules on the Moon.','https://www.isro.gov.in/Chandrayaan_1.html'],
  ['Mars Orbiter Mission','ISRO','5 November 2013','Mars technology and science','India’s first interplanetary mission entered Mars orbit in 2014.','https://www.isro.gov.in/MarsOrbiterMissionSpacecraft.html'],
  ['James Webb Space Telescope','NASA / ESA / CSA','25 December 2021','Infrared astronomy','Webb observes distant galaxies, star formation and exoplanets.','https://science.nasa.gov/mission/webb/','webb'],
  ['Chandrayaan-3','ISRO','14 July 2023','Lunar soft landing','The lander reached the lunar surface on 23 August 2023.','https://www.isro.gov.in/Chandrayaan3.html']
].map(([name,org,date,objective,description,source,img]) => ({name,org,date,objective,description,source,
  image:img ? '/assets/missions/'+img+'.jpg' : null}));

export const discoveries = [
  {title:'Webb reveals the Cosmic Cliffs',date:'2022',type:'Observation',object:'carina',text:'Infrared imaging reveals young stars and sculpted clouds in the Carina Nebula.'},
  {title:'A first view of a black hole shadow',date:'2019',type:'Milestone',object:'m87bh',text:'The Event Horizon Telescope published an image of the shadow of M87*.'},
  {title:'Seven worlds around a cool star',date:'2017',type:'Exoplanets',object:'trappist',text:'The TRAPPIST-1 system offers seven roughly Earth-sized planets for comparative study.'},
  {title:'Water on the Moon',date:'2009',type:'Observation',object:'moon',text:'Spacecraft observations found evidence of water and hydroxyl on the lunar surface.'},
  {title:'An expanding stellar remnant',date:'1054 / historical',type:'Historical',object:'crab',text:'The Crab Nebula is associated with a supernova recorded by historical observers.'}
];

export const concepts = [
  ['Big Bang','Scientific model','The universe has expanded from an early hot, dense state. The model is supported by observations including the cosmic microwave background.'],
  ['Spacetime','Scientific framework','Space and time form a connected geometry in relativity. Matter and energy influence that geometry.'],
  ['Dark matter','Evidence and open questions','Gravitational effects suggest additional matter beyond what emits or absorbs light. Its nature remains unknown.'],
  ['Dark energy','Evidence and open questions','A name for the component associated with the accelerated expansion of the universe. Its physical nature remains uncertain.'],
  ['Inflation','Hypothesis','A proposed period of rapid early expansion that could explain several observed features of the universe.'],
  ['Multiverse','Speculative hypothesis','Some physical models propose multiple universes. Direct observational confirmation is lacking.'],
  ['Parallel universes','Speculative concept','Different interpretations and models use this term in different ways. No other universe has been directly observed.'],
  ['Omniverse','Philosophical speculation','An informal term for a hypothetical totality of universes. It has no established observational definition.']
];

export const guides = [
  ['How to read a light-year','Distance','A light-year measures distance. It is the distance light travels in one year, about 9.46 trillion kilometres. Looking at distant objects also means seeing them as they were in the past.'],
  ['Why planets stay in orbit','Gravity','A planet moves forward while gravity continually bends its path toward the star. The result is an orbit, often shaped like an ellipse.'],
  ['Rocky worlds and giant planets','Planet science','Mercury, Venus, Earth and Mars have solid surfaces. Jupiter and Saturn are gas giants, while Uranus and Neptune are classified as ice giants.'],
  ['How stars change','Stellar evolution','Stars shine through nuclear fusion. Their mass strongly influences how they evolve and what remains when their fuel runs low.'],
  ['Reading astronomical images','Observation','Telescopes collect light across different wavelengths. Some published images combine several wavelength bands to reveal structures invisible to the human eye.'],
  ['What makes a world habitable?','Exoplanets','A habitable zone is a range of distances where liquid water might exist on a rocky surface under suitable conditions. A planet in that zone is not necessarily inhabited.']
];


