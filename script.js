document.addEventListener('DOMContentLoaded', () => {
    const registroForm = document.getElementById('registroForm');
    const listaRegistros = document.getElementById('listaRegistros');
    let registros = [];

    
    if (localStorage.getItem('eliteStoreRegistros')) {
        registros = JSON.parse(localStorage.getItem('eliteStoreRegistros'));
        mostrarRegistros();
    }

    registroForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const contrasena = document.getElementById('contrasena').value;

        
        if (!nombre || !email || !contrasena) {
            alert('Por favor, complete todos los campos.');
            return;
        }

        const nuevoRegistro = {
            id: Date.now(), 
            nombre: nombre,
            email: email,
            contrasena: contrasena 
        };

        registros.push(nuevoRegistro);
        guardarRegistros();
        mostrarRegistros();

        
        registroForm.reset();

        
        alert('¡Registro exitoso!');
    });

    function guardarRegistros() {
        localStorage.setItem('eliteStoreRegistros', JSON.stringify(registros));
    }

    function mostrarRegistros() {
        listaRegistros.innerHTML = ''; 
        registros.forEach(registro => {
            const li = document.createElement('li');
            
            li.textContent = `Nombre: ${registro.nombre}, Email: ${registro.email}`;
            listaRegistros.appendChild(li);
        });
    }

    
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            } else {
                entry.target.style.animationPlayState = 'paused'; 
            }
        });
    }, { threshold: 0.1 }); 

    sections.forEach(section => {
        section.style.animationPlayState = 'paused';
        observer.observe(section);
    });

    
    document.querySelectorAll('.product-item button').forEach(button => {
        button.addEventListener('click', (e) => {
            e.target.style.transform = 'scale(1.1)';
            setTimeout(() => {
                e.target.style.transform = 'scale(1)';
            }, 200);
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const registroForm = document.getElementById('registroForm');
    const listaRegistros = document.getElementById('listaRegistros');
    let registros = [];

    
    if (localStorage.getItem('eliteStoreRegistros')) {
        registros = JSON.parse(localStorage.getItem('eliteStoreRegistros'));
        mostrarRegistros();
    }

    registroForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const contrasena = document.getElementById('contrasena').value;

        
        if (!nombre || !email || !contrasena) {
            alert('Por favor, complete todos los campos.');
            return;
        }

        const nuevoRegistro = {
            id: Date.now(), 
            nombre: nombre,
            email: email,
            contrasena: contrasena 
        };

        registros.push(nuevoRegistro);
        guardarRegistros();
        mostrarRegistros();

        
        registroForm.reset();


        alert('¡Registro exitoso!');
    });

    function guardarRegistros() {
        localStorage.setItem('eliteStoreRegistros', JSON.stringify(registros));
    }

    function mostrarRegistros() {
        listaRegistros.innerHTML = ''; 
        registros.forEach(registro => {
            const li = document.createElement('li');
            
            li.textContent = `Nombre: ${registro.nombre}, Email: ${registro.email}`;
            listaRegistros.appendChild(li);
        });
    }

    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            } else {
                entry.target.style.animationPlayState = 'paused'; 
            }
        });
    }, { threshold: 0.1 }); 

    sections.forEach(section => {
        section.style.animationPlayState = 'paused'; 
        observer.observe(section);
    });

    
    document.querySelectorAll('.product-item button').forEach(button => {
        button.addEventListener('click', (e) => {
            e.target.style.transform = 'scale(1.1)';
            setTimeout(() => {
                e.target.style.transform = 'scale(1)';
            }, 200);
        });
    });
});

const btn = document.getElementById("btnArriba");


window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};


btn.onclick = function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};
let carrito = [];
let total = 0;

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  total += precio;

  actualizarCarrito();
}

function actualizarCarrito() {
  const lista = document.getElementById("listaCarrito");
  const totalElemento = document.getElementById("total");

  lista.innerHTML = "";

  carrito.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;
    lista.appendChild(li);
  });

  totalElemento.textContent = total;
}


function toggleCarrito() {
  document.getElementById("carritoPanel").classList.toggle("activo");
}


function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  total += precio;

  console.log(carrito);
  actualizarCarrito();
}




