document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('movieInput');
    const button = document.getElementById('searchBtn');
    const resultArea = document.getElementById('resultArea');

    const API_KEY = 'fa58cbad1aa62f9976f742dc821cbc3e'; 
    
    const SEARCH_URL_BASE = 'https://api.themoviedb.org/3/search/movie';
    const IMAGE_URL_BASE = 'https://image.tmdb.org/t/p/w500'; 

    const searchMovie = async () => {
        const query = input.value.trim();
        if (!query) return; 

        resultArea.innerHTML = '<p class="text-cyan-400">Cargando...</p>';

        const finalUrl = `${SEARCH_URL_BASE}?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=es-ES`;

        try {
            const response = await fetch(finalUrl); 

            if (!response.ok) {
                if (response.status === 401) {
                    resultArea.innerHTML = '<p class="text-red-500">Error: Clave API no válida. Revise la constante API_KEY.</p>';
                } else {
                    resultArea.innerHTML = '<p class="text-red-500">Error al buscar la película.</p>';
                }
                return;
            }

            const data = await response.json(); 
            const movie = data.results[0];
            
            if (!movie) {
                resultArea.innerHTML = `<p class="text-red-500">No se encontró "${query}".</p>`;
                return;
            }
            const posterPath = movie.poster_path;
            const imageUrl = posterPath 
                ? `${IMAGE_URL_BASE}${posterPath}`
                : 'https://placehold.co/300x450/334155/ffffff?text=Sin+Póster'; 

            resultArea.innerHTML = `
                <div class="bg-gray-800 p-8 rounded-xl shadow-2xl text-left border-t-4 border-cyan-500 mx-auto max-w-xl flex flex-col items-center">
                    
                    <!-- IMAGEN DEL PÓSTER (Agregada) -->
                    <img src="${imageUrl}" alt="Póster de ${movie.title}" class="w-48 h-auto rounded-lg shadow-xl mb-6"/>

                    <h2 class="text-3xl font-bold text-cyan-400 mb-2 text-center">${movie.title} (${movie.release_date.substring(0, 4)})</h2>
                    
                    <p class="text-yellow-500 font-bold text-xl mb-4">
                        ⭐ Valoración: ${movie.vote_average.toFixed(1)} / 10
                    </p>
                    
                    <hr class="border-gray-700 w-full my-4"/>
                    
                    <div class="w-full">
                        <h3 class="text-lg font-semibold text-yellow-400 mt-4 mb-2">Sinopsis:</h3>
                        <p class="text-gray-200 leading-relaxed">${movie.overview || 'Sinopsis no disponible.'}</p>
                    </div>
                </div>
            `;

        } catch (err) {
            resultArea.innerHTML = `<p class="text-red-500">Error: No se pudo obtener la información. Revise la clave API o la conexión.</p>`;
            console.error('Error en la búsqueda:', err);
        }
    };

    button.addEventListener('click', searchMovie);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchMovie();
    });
});