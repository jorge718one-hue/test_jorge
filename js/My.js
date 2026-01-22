const appTest = Vue.createApp({
  data(){
    return{
      titulo:'Test de Autos',
      pregunta:'¿Cuál es tu modelo de auto favorito?',
      nombre:'',
      opcionSeleccionada:'',
      mostrarResultado:false,

      autos:[
        {
          nombre:'Porsche',
          imagen:'https://upload.wikimedia.org/wikipedia/commons/9/96/Porsche_911_GT3_RS.jpg',
          descripcion:'Motor bóxer, alto desempeño y tracción trasera.'
        },
        {
          nombre:'Camaro ZL1',
          imagen:'https://pixabay.com/es/images/download/sports-car-4826752_1920.jpg',
          descripcion:'V8 supercargado con gran potencia y sonido agresivo.'
        },
        {
          nombre:'Mustang Dark Horse',
          imagen:'https://cdn.pixabay.com/photo/2016/12/06/18/27/ford-mustang-1880381_1280.jpg',
          descripcion:'Motor V8 atmosférico enfocado en pista.'
        },
        {
          nombre:'Lamborghini Aventador',
          imagen:'https://cdn.pixabay.com/photo/2016/11/22/19/15/lamborghini-1850129_1280.jpg',
          descripcion:'Motor V12, diseño extremo y tracción integral.'
        },
        {
          nombre:'McLaren 720S',
          imagen:'https://upload.wikimedia.org/wikipedia/commons/1/1f/McLaren_720S.jpg',
          descripcion:'Motor V8 biturbo, chasis ligero y tecnología avanzada.'
        }
      ]
    }
  },
  methods:{
    verResultado(){
      if(this.opcionSeleccionada !== ''){
        this.mostrarResultado = true;
      }
    }
  }
});

appTest.mount('#appTest');

