//Task 20: Movie Booking System//

const movies =["Inception","Interstellar","The Dark Knight"];


const movieBookings= movies.map((movie,index) => {
    return{
        movieName:movie,
        bookingID:`BK-${movie.substring(0,3).toUpperCase()}-${100 + index}`
    };

});


console.log(movieBookings);