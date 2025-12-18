
import type { City, Movie, Theater, Show, Seat, MovieCategory } from './types';

export const cities: City[] = [
  { id: 'mumbai', name: 'Mumbai' },
  { id: 'delhi', name: 'Delhi' },
  { id: 'bangalore', name: 'Bangalore' },
  { id: 'chennai', name: 'Chennai' },
  { id: 'kolkata', name: 'Kolkata' },
  { id: 'hyderabad', name: 'Hyderabad' },
];

export const movieCategories: MovieCategory[] = [
    { id: 'hollywood', name: 'Hollywood' },
    { id: 'bollywood', name: 'Bollywood' },
    { id: 'kollywood', name: 'Kollywood' },
    { id: 'korean', name: 'Korean' },
    { id: 'japanese', name: 'Japanese' },
];

export const genres = [
    'Action', 'Comedy', 'Drama', 'Sci-Fi', 'Romance', 'Thriller', 'Horror', 'Animation', 'Mystery', 'Crime', 'Biography', 'Fantasy', 'Adventure', 'Historical', 'Heist', 'Family'
];

export const movies: Movie[] = [
  // Kollywood
  { id: 'k1', title: 'Leo', description: 'A mild-mannered café owner becomes a local hero through an act of violence, which sets off repercussions with a drug cartel that believes he was part of them.', duration: 164, genres: ['Action', 'Thriller'], rating: 8.2, posterImageId: 'leo-poster', categoryId: 'kollywood' },
  { id: 'k2', title: 'Jailer', description: 'A retired jailer goes on a manhunt to find his son\'s killers. But the road leads him to a familiar, dark path.', duration: 168, genres: ['Action', 'Drama'], rating: 8.0, posterImageId: 'jailer-poster', categoryId: 'kollywood' },
  { id: 'k3', title: 'Vikram', description: 'A special agent investigates a murder committed by a masked group of serial killers.', duration: 175, genres: ['Action', 'Crime'], rating: 8.4, posterImageId: 'vikram-poster', categoryId: 'kollywood' },
  { id: 'k4', title: 'Master', description: 'An alcoholic professor is sent to a juvenile school, where he clashes with a gangster who uses the children for criminal activities.', duration: 179, genres: ['Action', 'Drama'], rating: 7.9, posterImageId: 'master-poster', categoryId: 'kollywood' },
  { id: 'k5', title: 'Kaithi', description: 'A recently released prisoner races against time to drive poisoned cops to a hospital in exchange for meeting his daughter.', duration: 145, genres: ['Action', 'Thriller'], rating: 8.5, posterImageId: 'kaithi-poster', categoryId: 'kollywood' },
  { id: 'k6', title: 'Ponniyin Selvan: I', description: 'Vandiyathevan sets out to cross the Chola land to deliver a message from the Crown Prince Aditha Karikalan.', duration: 167, genres: ['Historical', 'Drama'], rating: 8.1, posterImageId: 'ps1-poster', categoryId: 'kollywood' },
  { id: 'k7', title: 'Doctor', description: 'A military doctor goes after a human trafficking ring to rescue a young girl.', duration: 148, genres: ['Action', 'Comedy'], rating: 7.6, posterImageId: 'doctor-poster', categoryId: 'kollywood' },
  { id: 'k8', title: 'Thunivu', description: 'A mysterious mastermind and his team execute a bank heist to find the corporate looted people\'s money.', duration: 146, genres: ['Action', 'Heist'], rating: 7.2, posterImageId: 'thunivu-poster', categoryId: 'kollywood' },
  { id: 'k9', title: 'Love Today', description: 'A young man and his girlfriend must exchange their phones for 24 hours to get her father\'s approval for their marriage.', duration: 154, genres: ['Romance', 'Comedy'], rating: 7.8, posterImageId: 'love-today-poster', categoryId: 'kollywood' },
  { id: 'k10', title: 'Maaveeran', description: 'A timid comic book artist, after a head injury, starts hearing a voice that narrates his life as an epic tale and pushes him to confront a corrupt politician.', duration: 166, genres: ['Action', 'Fantasy'], rating: 7.9, posterImageId: 'maaveeran-poster', categoryId: 'kollywood' },

  // Hollywood
  { id: 'h1', title: 'Oppenheimer', description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', duration: 180, genres: ['Biography', 'Drama'], rating: 8.6, posterImageId: 'oppenheimer-poster', categoryId: 'hollywood' },
  { id: 'h2', title: 'Dune: Part Two', description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', duration: 166, genres: ['Sci-Fi', 'Adventure'], rating: 8.7, posterImageId: 'dune2-poster', categoryId: 'hollywood' },
  { id: 'h3', title: 'John Wick: Chapter 4', description: 'John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.', duration: 169, genres: ['Action', 'Thriller'], rating: 8.1, posterImageId: 'john-wick-4-poster', categoryId: 'hollywood' },
  { id: 'h4', title: 'The Batman', description: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption and question his family\'s involvement.', duration: 176, genres: ['Action', 'Crime'], rating: 7.9, posterImageId: 'the-batman-poster', categoryId: 'hollywood' },
  { id: 'h5', title: 'Avatar: The Way of Water', description: 'Jake Sully and Ney\'tiri have formed a family and are doing everything to stay together. However, they must leave their home and explore the regions of Pandora.', duration: 192, genres: ['Sci-Fi', 'Fantasy'], rating: 7.8, posterImageId: 'avatar-2-poster', categoryId: 'hollywood' },
  { id: 'h6', title: 'Top Gun: Maverick', description: 'After more than thirty years of service as one of the Navy\'s top aviators, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot.', duration: 130, genres: ['Action', 'Drama'], rating: 8.3, posterImageId: 'top-gun-maverick-poster', categoryId: 'hollywood' },
  { id: 'h7', title: 'Inception', description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.', duration: 148, genres: ['Sci-Fi', 'Thriller'], rating: 8.8, posterImageId: 'inception-poster', categoryId: 'hollywood' },
  { id: 'h8', title: 'Interstellar', description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', duration: 169, genres: ['Sci-Fi', 'Drama'], rating: 8.7, posterImageId: 'interstellar-poster', categoryId: 'hollywood' },
  { id: 'h9', title: 'Spider-Man: No Way Home', description: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.', duration: 148, genres: ['Action', 'Fantasy'], rating: 8.2, posterImageId: 'spiderman-nwh-poster', categoryId: 'hollywood' },
  { id: 'h10', title: 'The Dark Knight', description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.', duration: 152, genres: ['Action', 'Crime'], rating: 9.0, posterImageId: 'dark-knight-poster', categoryId: 'hollywood' },
  
  // Korean
  { id: 'kr1', title: 'Parasite', description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.', duration: 132, genres: ['Thriller', 'Drama'], rating: 8.6, posterImageId: 'parasite-poster', categoryId: 'korean' },
  { id: 'kr2', title: 'Train to Busan', description: 'While a zombie virus breaks out in South Korea, passengers struggle to survive on the train from Seoul to Busan.', duration: 118, genres: ['Action', 'Horror'], rating: 8.1, posterImageId: 'train-to-busan-poster', categoryId: 'korean' },
  { id: 'kr3', title: 'Exhuma', description: 'The process of exhuming an ominous grave unleashes dreadful consequences buried underneath.', duration: 134, genres: ['Horror', 'Mystery'], rating: 7.9, posterImageId: 'exhuma-poster', categoryId: 'korean' },
  { id: 'kr4', title: 'The Roundup', description: 'The "Beast Cop" Ma Seok-do heads to a foreign country to extradite a suspect, but soon discovers additional murder cases and learns about a vicious killer who has been committing crimes against tourists for several years.', duration: 106, genres: ['Action', 'Crime'], rating: 7.7, posterImageId: 'the-roundup-poster', categoryId: 'korean' },
  { id: 'kr5', title: 'Decision to Leave', description: 'A detective investigating a man\'s death in the mountains meets the dead man\'s mysterious wife in the course of his dogged sleuthing.', duration: 139, genres: ['Romance', 'Thriller'], rating: 7.8, posterImageId: 'decision-to-leave-poster', categoryId: 'korean' },
  { id: 'kr6', title: 'Oldboy', description: 'After being kidnapped and imprisoned for fifteen years, Oh Dae-Su is released, only to find that he must find his captor in five days.', duration: 120, genres: ['Thriller', 'Drama'], rating: 8.4, posterImageId: 'oldboy-poster', categoryId: 'korean' },
  { id: 'kr7', title: 'Midnight Runners', description: 'Two friends who are students at the Korean National Police University witness a kidnapping and decide to work together to track down the culprits.', duration: 109, genres: ['Action', 'Comedy'], rating: 7.5, posterImageId: 'midnight-runners-poster', categoryId: 'korean' },
  { id: 'kr8', title: 'Along With the Gods', description: 'After dying unexpectedly, firefighter Ja-hong is taken to the afterlife by 3 afterlife guardians. He is told that he will have 7 trials over 49 days.', duration: 140, genres: ['Fantasy', 'Drama'], rating: 8.2, posterImageId: 'along-with-the-gods-poster', categoryId: 'korean' },
  { id: 'kr9', title: 'The Man from Nowhere', description: 'A quiet pawnshop keeper with a violent past takes on a drug-and-organ trafficking ring in hope of saving the child who is his only friend.', duration: 119, genres: ['Action', 'Thriller'], rating: 8.0, posterImageId: 'man-from-nowhere-poster', categoryId: 'korean' },
  { id: 'kr10', title: 'Broker', description: 'Boxes are left out for people to anonymously drop off their unwanted babies. A group of unlikely characters embark on a road trip to find new parents for a baby.', duration: 129, genres: ['Drama'], rating: 7.6, posterImageId: 'broker-poster', categoryId: 'korean' },

  // Bollywood
  { id: 'b1', title: 'Pathaan', description: 'An Indian RAW agent, Pathaan, gets to know of a major impending attack against India, mounted by a mercenary group led by a former RAW agent.', duration: 146, genres: ['Action', 'Thriller'], rating: 7.4, posterImageId: 'pathaan-poster', categoryId: 'bollywood' },
  { id: 'b2', title: 'Jawan', description: 'A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.', duration: 169, genres: ['Action', 'Drama'], rating: 7.6, posterImageId: 'jawan-poster', categoryId: 'bollywood' },
  { id: 'b3', title: '3 Idiots', description: 'Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently.', duration: 170, genres: ['Comedy', 'Drama'], rating: 8.4, posterImageId: '3-idiots-poster', categoryId: 'bollywood' },
  { id: 'b4', title: 'Andhadhun', description: 'A series of mysterious events change the life of a blind pianist, who must now report a crime that he should technically not know about.', duration: 139, genres: ['Thriller', 'Crime'], rating: 8.2, posterImageId: 'andhadhun-poster', categoryId: 'bollywood' },
  { id: 'b5', title: 'Brahmāstra', description: 'A DJ with a mysterious connection to fire, must venture into a world of celestial weapons to prevent the balance of power from being disrupted.', duration: 167, genres: ['Fantasy', 'Action'], rating: 6.9, posterImageId: 'brahmastra-poster', categoryId: 'bollywood' },

  // Japanese
  { id: 'j1', title: 'Your Name', description: 'Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart?', duration: 106, genres: ['Romance', 'Fantasy'], rating: 8.8, posterImageId: 'your-name-poster', categoryId: 'japanese' },
  { id: 'j2', title: 'Suzume', description: 'A young girl traveling through the ruins of Japan must close a series of mysterious doors that are causing disaster.', duration: 122, genres: ['Fantasy', 'Adventure'], rating: 8.1, posterImageId: 'suzume-poster', categoryId: 'japanese' },
  { id: 'j3', title: 'Spirited Away', description: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.', duration: 125, genres: ['Animation', 'Fantasy'], rating: 8.6, posterImageId: 'spirited-away-poster', categoryId: 'japanese' },
  { id: 'j4', title: 'Rurouni Kenshin', description: 'A former legendary assassin gives up his life of bloodshed and becomes a wandering samurai. He protects the oppressed.', duration: 134, genres: ['Action', 'Drama'], rating: 7.9, posterImageId: 'rurouni-kenshin-poster', categoryId: 'japanese' },
  { id: 'j5', title: 'Godzilla Minus One', description: 'Post-war Japan is at its lowest point when a new crisis emerges in the form of a giant monster, baptized in the horrific power of the atomic bomb.', duration: 125, genres: ['Action', 'Sci-Fi'], rating: 8.3, posterImageId: 'godzilla-minus-one-poster', categoryId: 'japanese' },
];

const theaterNames = [
    'Cineplex', 'Multiplex', 'Grand', 'Regal', 'Palace', 'Starlight', 'Liberty', 'Gopalan', 'Sathyam', 'Prasads',
    'Nandan', 'Wave', 'AGS', 'Asian', 'Star', 'Apsara', 'Plaza', 'INOX', 'PVR', 'Metro', 'Aura', 'Galaxy', 'Miraj',
    'Fun', 'Gold', 'Cinepolis', 'Carnival', 'Mukta', 'IMAX', '4DX'
];
const theaterLocations = [
    'Andheri', 'Bandra', 'Colaba', 'Juhu', 'Marine Lines', 'Connaught Place', 'Saket', 'Noida', 'Gurgaon', 'Koramangala',
    'Indiranagar', 'Mysore Road', 'Jayanagar', 'Royapettah', 'T. Nagar', 'Adyar', 'Velachery', 'Tank Bund', 'Kukatpally',
    'Banjara Hills', 'Gachibowli', 'AJC Bose Road', 'Hatibagan', 'Salt Lake', 'Howrah', 'Park Street', 'Forum Mall', 
    'South City', 'Quest Mall', 'Ambience Mall', 'Select Citywalk', 'DLF CyberHub', 'Orion Mall', 'Phoenix Marketcity'
];

// Simple seeded PRNG for deterministic "randomness"
const sfc32 = (a: number, b: number, c: number, d: number) => {
    return () => {
      a |= 0; b |= 0; c |= 0; d |= 0;
      let t = (a + b) | 0;
      a = b ^ (b >>> 9);
      b = (c + (c << 3)) | 0;
      c = (c << 21) | (c >>> 11);
      d = (d + 1) | 0;
      t = (t + d) | 0;
      c = (c + t) | 0;
      return (t >>> 0) / 4294967296;
    };
};

const generateTheaters = (): Theater[] => {
    const allTheaters: Theater[] = [];
    let theaterIdCounter = 1;

    cities.forEach(city => {
        const seed = city.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const rand = sfc32(seed, seed, seed, seed);

        const shuffledNames = [...theaterNames].sort(() => rand() - 0.5);
        const shuffledLocations = [...theaterLocations].sort(() => rand() - 0.5);
        
        for (let i = 0; i < 10; i++) {
             allTheaters.push({
                id: `t${theaterIdCounter++}`,
                name: `${shuffledNames[i % shuffledNames.length]} Cinemas`,
                cityId: city.id,
                address: `${shuffledLocations[i % shuffledLocations.length]}, ${city.name}`
            });
        }
    });

    return allTheaters;
};

export const theaters: Theater[] = generateTheaters();

const deterministicShuffle = <T>(arr: T[], seed: string): T[] => {
  let i = arr.length;
  // A simple seed hashing function
  let s = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const rand = sfc32(s,s,s,s);
  const result = [...arr]; // Create a mutable copy

  while (i > 0) {
    const index = Math.floor(rand() * i);
    i--;
    [result[i], result[index]] = [result[index], result[i]];
  }
  return result;
};


const generateSeats = (showId: string): Seat[][] => {
  const seats: Seat[][] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = 14;
  
  // Create a seeded random generator for this specific show
  const seed = showId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const rand = sfc32(seed, seed, seed, seed);

  for (let i = 0; i < rows.length; i++) {
    const row: Seat[] = [];
    for (let j = 1; j <= cols; j++) {
      if (j === 4 || j === 11) {
        row.push({ id: `gap-${i}-${j}`, row: rows[i], number: j, status: 'booked', isGap: true });
      } else {
        const seatId = `${showId}-${rows[i]}${j}`;
        const isBooked = rand() < 0.3; // ~30% chance of being booked
        row.push({
          id: seatId,
          row: rows[i],
          number: j,
          status: isBooked ? 'booked' : 'available',
        });
      }
    }
    seats.push(row);
  }
  return seats;
};

const generateShowsForCity = (cityId: string): Show[] => {
    const cityTheaters = theaters.filter(t => t.cityId === cityId);
    const cityShows: Show[] = [];
    let showIdCounter = cities.findIndex(c => c.id === cityId) * 1000;

    const seed = cityId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const rand = sfc32(seed, seed, seed, seed);

    // Define movie pools for each category
    const koreanMovies = movies.filter(m => m.categoryId === 'korean');
    const hollywoodMovies = movies.filter(m => m.categoryId === 'hollywood');
    const bollywoodMovies = movies.filter(m => m.categoryId === 'bollywood');
    const kollywoodMovies = movies.filter(m => m.categoryId === 'kollywood');
    const japaneseMovies = movies.filter(m => m.categoryId === 'japanese');
    
    // Shuffle pools for variety
    const shuffledKorean = [...koreanMovies].sort(() => rand() - 0.5);
    const shuffledHollywood = [...hollywoodMovies].sort(() => rand() - 0.5);
    const shuffledBollywood = [...bollywoodMovies].sort(() => rand() - 0.5);
    const shuffledKollywood = [...kollywoodMovies].sort(() => rand() - 0.5);
    const shuffledJapanese = [...japaneseMovies].sort(() => rand() - 0.5);

    // Build the final movie pool for the city
    const cityMoviePool: Movie[] = [];
    
    // Add 5-7 Korean movies
    cityMoviePool.push(...shuffledKorean.slice(0, Math.floor(rand() * 3) + 5));

    // Distribute other categories based on city
    switch (cityId) {
        case 'mumbai':
        case 'delhi':
             cityMoviePool.push(...shuffledBollywood.slice(0, 5));
             cityMoviePool.push(...shuffledHollywood.slice(0, 4));
             cityMoviePool.push(...shuffledKollywood.slice(0, 1));
             cityMoviePool.push(...shuffledJapanese.slice(0, 1));
            break;
        case 'bangalore':
             cityMoviePool.push(...shuffledHollywood.slice(0, 4));
             cityMoviePool.push(...shuffledKollywood.slice(0, 3));
             cityMoviePool.push(...shuffledBollywood.slice(0, 2));
             cityMoviePool.push(...shuffledJapanese.slice(0, 1));
            break;
        case 'chennai':
             cityMoviePool.push(...shuffledKollywood.slice(0, 6));
             cityMoviePool.push(...shuffledHollywood.slice(0, 3));
             cityMoviePool.push(...shuffledBollywood.slice(0, 1));
            break;
        case 'hyderabad':
             cityMoviePool.push(...shuffledKollywood.slice(0, 4)); // Often screens Tamil/Telugu movies
             cityMoviePool.push(...shuffledBollywood.slice(0, 4));
             cityMoviePool.push(...shuffledHollywood.slice(0, 3));
            break;
        case 'kolkata':
             cityMoviePool.push(...shuffledBollywood.slice(0, 5));
             cityMoviePool.push(...shuffledHollywood.slice(0, 4));
             cityMoviePool.push(...shuffledJapanese.slice(0, 2));
            break;
        default:
             cityMoviePool.push(...shuffledHollywood.slice(0,5), ...shuffledBollywood.slice(0,5));
    }
    
    // Remove duplicates and create the final pool
    const uniqueMovieIds = new Set(cityMoviePool.map(m => m.id));
    const finalMoviePool = Array.from(uniqueMovieIds).map(id => movies.find(m => m.id === id)!);

    const showTimes = ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '06:00 PM', '07:30 PM', '09:00 PM', '10:30 PM'];

    cityTheaters.forEach(theater => {
        const theaterSeed = theater.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const theaterRand = sfc32(theaterSeed, theaterSeed, theaterSeed, theaterSeed);
        
        // Each theater shows 3-5 movies
        const moviesInTheater = [...finalMoviePool].sort(() => theaterRand() - 0.5).slice(0, Math.floor(theaterRand() * 3) + 3);
        
        moviesInTheater.forEach(movie => {
             const movieSeed = movie.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
             const movieRand = sfc32(movieSeed, movieSeed, movieSeed, movieSeed);

            // Each movie has 2-4 showtimes
            const timesForMovie = [...showTimes].sort(() => movieRand() - 0.5).slice(0, Math.floor(movieRand() * 3) + 2);
            
            timesForMovie.forEach(time => {
                const showId = `s${showIdCounter++}`;
                cityShows.push({
                    id: showId,
                    movieId: movie.id,
                    theaterId: theater.id,
                    time: time,
                    date: '2024-08-01', // Static date for simplicity
                    seats: generateSeats(showId),
                });
            });
        });
    });

    return cityShows;
};


export const shows: Show[] = cities.flatMap(city => generateShowsForCity(city.id));
