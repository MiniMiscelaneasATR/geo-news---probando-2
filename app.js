const { createApp } = Vue;
const { createRouter, createWebHashHistory } = VueRouter;
const { createStore } = Vuex;

// BASE DE DATOS AMPLIADA (Para que no se vea cortado)
const NOTICIAS_DB = [
    { 
        id: 1, 
        titulo: "Descubrimiento de nuevas capas en el núcleo terrestre", 
        categoria: "geologia", 
        fecha: "2026-03-04", 
        contenido: "Un equipo internacional de sismólogos ha detectado una estructura metálica de 650 km de espesor en el centro del núcleo interno. Este hallazgo sugiere que la Tierra tuvo un evento global significativo en su pasado remoto que alteró su cristalización sismológica. Los datos fueron obtenidos analizando ondas de terremotos que rebotaron hasta cinco veces a través del diámetro del planeta.",
        imagen: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800"
    },
    { 
        id: 2, 
        titulo: "Litio: El nuevo motor de la economía minera", 
        categoria: "mineria", 
        fecha: "2026-03-03", 
        contenido: "La demanda de litio para baterías de vehículos eléctricos ha impulsado nuevas técnicas de extracción directa (DLE) en los salares del norte de Chile. Estas tecnologías prometen reducir el consumo de agua en un 50% y acelerar el proceso de obtención de carbonato de litio de grado batería, posicionando a la región como el líder indiscutido de la transición energética global.",
        imagen: "https://images.unsplash.com/photo-1576085898323-2183ba9b21ea?w=800"
    }
];

const store = createStore({
    state() {
        return {
            usuario: JSON.parse(localStorage.getItem('user')) || null,
            // Objeto para guardar comentarios por ID de noticia [cite: 18, 19]
            comentarios: JSON.parse(localStorage.getItem('comentarios')) || {},
            recientes: []
        }
    },
    mutations: {
        LOGIN(state, user) { state.usuario = user; localStorage.setItem('user', JSON.stringify(user)); },
        // Lógica para publicar comentarios reactivos 
        AGREGAR_COMENTARIO(state, payload) {
            const { noticiaId, texto, autor } = payload;
            if (!state.comentarios[noticiaId]) {
                state.comentarios[noticiaId] = [];
            }
            state.comentarios[noticiaId].push({
                autor,
                texto,
                fecha: new Date().toLocaleString()
            });
            localStorage.setItem('comentarios', JSON.stringify(state.comentarios));
        }
    },
    actions: {
        // Las acciones son ideales para operaciones asíncronas, como guardar en Firebase.
        publicarComentario(context, payload) {
            // Aquí iría la lógica para guardar el comentario en Firebase.
            // Por ejemplo: await db.collection('noticias').doc(payload.noticiaId).collection('comentarios').add(...)
            
            // Una vez guardado en Firebase, confirmamos la mutación para actualizar el estado local.
            context.commit('AGREGAR_COMENTARIO', payload);
        }
    }
});

const Detalle = {
    // 1. Manejo de estado local para la noticia y carga asíncrona
    data() { 
        return { 
            noticia: null, 
            loading: true,
            nuevoComentario: "" 
        } 
    },
    computed: {
        // El ID de la noticia se obtiene de los parámetros de la ruta
        noticiaId() { return parseInt(this.$route.params.id) },
        comentarios() { return this.$store.state.comentarios[this.$route.params.id] || [] },
        usuario() { return this.$store.state.usuario }
    },
    methods: {
        publicar() {
            if (!this.usuario) return alert("Debes iniciar sesión para comentar");
            if (this.nuevoComentario.trim()) {
                // 3. Despachar una acción en lugar de una mutación directa para manejar la asincronía
                this.$store.dispatch('publicarComentario', {
                    noticiaId: this.noticia.id,
                    texto: this.nuevoComentario,
                    autor: this.usuario.nombre
                });
                this.nuevoComentario = ""; // Limpiar el campo
            }
        },
        // 2. Función asíncrona para cargar los datos de la noticia
        async cargarNoticia() {
            this.loading = true;
            // Simulamos una llamada a una API o Firebase con un setTimeout
            // En una implementación real, aquí usarías fetch o la SDK de Firebase:
            // const doc = await db.collection('noticias').doc(this.noticiaId).get();
            // this.noticia = doc.exists ? { id: doc.id, ...doc.data() } : null;
            await new Promise(resolve => setTimeout(resolve, 500)); // Simula espera de red

            // Usamos la base de datos local, pero con sintaxis estricta (===)
            this.noticia = NOTICIAS_DB.find(n => n.id === this.noticiaId);
            this.loading = false;
        }
    },
    // El hook `created` se ejecuta cuando el componente es creado. Ideal para cargar datos.
    created() {
        this.cargarNoticia();
    },
    // Observador para recargar la noticia si el ID en la URL cambia
    watch: {
        noticiaId() {
            this.cargarNoticia();
        }
    },
    template: `
        <div class="container my-5">
            <div v-if="loading" class="text-center">
                <div class="spinner-border text-success" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
            </div>
            <div v-else-if="noticia" class="row justify-content-center">
                <div class="col-lg-10">
                    <!-- Sugerencia: Mover estilos en línea a una clase CSS para mejor mantenibilidad -->
                    <img :src="noticia.imagen" class="img-fluid rounded mb-4 w-100" style="max-height:400px; object-fit:cover;">
                    <h1 class="display-4 fw-bold">{{ noticia.titulo }}</h1>
                    <p class="text-success fw-bold">{{ noticia.categoria.toUpperCase() }} | {{ noticia.fecha }}</p>
                    <hr>
                    <div class="fs-5 mb-5" style="white-space: pre-wrap; line-height: 1.8;">
                        {{ noticia.contenido }}
                    </div>

                    <div class="bg-light p-4 rounded shadow-sm">
                        <h4>Comentarios ({{ comentarios.length }})</h4>
                        
                        <div v-for="(c, index) in comentarios" :key="index" class="mb-3 p-3 bg-white border-start border-success border-4 rounded">
                            <div class="d-flex justify-content-between">
                                <strong>@{{ c.autor }}</strong>
                                <small class="text-muted">{{ c.fecha }}</small>
                            </div>
                            <p class="mb-0 mt-2">{{ c.texto }}</p>
                        </div>

                        <div class="mt-4 pt-3 border-top">
                            <h5>Deja tu opinión</h5>
                            <div v-if="usuario">
                                <textarea v-model="nuevoComentario" class="form-control mb-2" rows="3" placeholder="¿Qué opinas de este avance geológico?"></textarea>
                                <button @click="publicar" class="btn btn-success">Publicar Comentario</button>
                            </div>
                            <div v-else class="alert alert-warning">
                                <router-link to="/login">Inicia sesión</router-link> para participar en la discusión.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else class="alert alert-danger text-center">
                <h4>Error 404</h4>
                <p>La noticia que buscas no fue encontrada.</p>
            </div>
        </div>
    `
};

// ... (El resto del Router e Inicio se mantienen igual que la versión anterior)