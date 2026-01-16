/* ==========================================
   1. VARIABLES Y CARGA DE DATOS
   ========================================== */
// Leemos la memoria. Si no hay nada, array vacío.
let cars = JSON.parse(localStorage.getItem('cars')) || [];

// Referencias a los elementos del HTML
const container = document.getElementById("containerPhotos");
const btnSave = document.getElementById("btnSaveCar");

/* ==========================================
   2. FUNCIÓN PARA PINTAR (RENDER)
   ========================================== */
function renderCars() {
    container.innerHTML = ''; 

    cars.forEach((car, index) => {
        let html = `
        <div class="col-auto mb-4"> 
            
            <div id="card-${index}" class="card card-custom shadow-sm border-0">
                
                <div class="card-body d-flex flex-column">
                    <div>
                        <h5 class="fw-bold mb-0 text-truncate">${car.name}</h5>
                        <h6 class="text-muted small">${car.type}</h6>
                    </div>
                    
                    <div class="text-center">
                        <img src="${car.img}" alt="${car.name}" class="img-car-custom">
                        
                        <img src="data-koenigsseg.png" alt="specs" class="img-specs-custom">
                    </div>
                        
                    <div class="row align-items-center footer-card-custom mt-auto">
                        <div class="col-6">
                            <p class="fw-bold fs-5 mb-0">${car.price}</p>
                        </div>
                        <div class="col-6 text-end">
                            <button class="btn btn-primary w-100" onclick="rentCar('${car.name}')">Rent</button>
                        </div>
                    </div>

                    <button class="btn btn-outline-danger btn-sm w-100 mt-3" onclick="deleteCar(${car.id})">
                        Eliminar
                    </button>
                </div>  
            </div>
        </div>`;
        
        container.innerHTML += html;
    });
}
/* ==========================================
   3. EVENTO: GUARDAR CON IMAGEN DE CARPETA
   ========================================== */
btnSave.addEventListener('click', function() {
    // 1. Capturamos textos
    const name = document.getElementById('inputName').value;
    const type = document.getElementById('inputType').value;
    const price = document.getElementById('inputPrice').value;
    
    // 2. Capturamos EL ARCHIVO (Imagen)
    const fileInput = document.getElementById('inputImg');
    const file = fileInput.files[0]; // El primer archivo que seleccionaste

    // Validamos que todo esté lleno
    if(name && price && file) {
        
        // Creamos un Lector de Archivos
        const reader = new FileReader();

        // Esta función corre cuando el lector termina de procesar la imagen
        reader.onload = function(e) {
            
            // Convertimos la imagen a un código de texto largo (Base64)
            const base64Image = e.target.result;

            const newCar = {
                id: Date.now(),
                name: name,
                type: type,
                price: price, 
                img: base64Image // Guardamos la imagen convertida
            };

            // Intentamos guardar (try/catch por si la imagen es muy pesada)
            try {
                cars.push(newCar);
                localStorage.setItem('cars', JSON.stringify(cars));

                // Actualizamos todo
                renderCars();
                
                // Cerramos modal y limpiamos
                const modalElement = document.querySelector('#addCarModal');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
                document.getElementById('formCar').reset();

            } catch (error) {
                alert(" La imagen es muy pesada para guardarla en el navegador. Intenta con una más liviana (menos de 2MB).");
                cars.pop(); // Cancelamos el guardado en la lista
            }
        };

        // LEER LA IMAGEN: Aquí empieza la magia
        reader.readAsDataURL(file);

    } else {
        alert("¡Faltan datos! Asegúrate de seleccionar una imagen.");
    }
});

/* ==========================================
   4. FUNCIONES EXTRAS
   ========================================== */
function deleteCar(idToDelete) {
    if(confirm("¿Eliminar este vehículo?")) {
        cars = cars.filter(car => car.id !== idToDelete);
        localStorage.setItem('cars', JSON.stringify(cars));
        renderCars();
    }
}

function rentCar(carName) {
    alert("Rentando: " + carName);
}

// INICIO
renderCars();