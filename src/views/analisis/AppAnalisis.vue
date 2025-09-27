<template>
  <div class="login-background">
    <div class="container mt-10">
       
      <button @click="generatePDF" class="download-button">
        Descargar PDF
      </button>
  <div id="pdf-content">
      <h1 class="title-principal is-3 margen">Análisis</h1>
      <div class="dashboard-section">
        <div class="statistical-analysis">
          <h2 class="analysis-title"><b>Análisis Estadístico general</b></h2>
          <h3 class="analysis-title">Resultado de encuestas</h3>
          <div class="stats-container">
            <p><strong>Media:</strong> {{ media }}</p>
            <p><strong>Mediana:</strong> {{ mediana }}</p>
            <p><strong>Moda:</strong> {{ moda }}</p>
            <p><strong>Desviación Estándar:</strong> {{ desviacionEstandar }}</p>
            <p><strong>Rango:</strong> {{ rango }}</p>
            <p><strong>Interpretación:</strong> {{ interpretacion }}</p>
          </div>
        </div>


        <div class="charts-container mt-50">
          <div class="chart-item">
            <div class="chart-content">
              <canvas id="barChart"></canvas>
            </div>
            <div class="recommendations">
              <h3>Recomendaciones</h3>
              <ul>
                <li v-for="(recommendation, index) in recommendations" :key="index">
                  <strong>{{ recommendation.category }}:</strong> {{ recommendation.recommendation }}
                </li>
              </ul>
            </div>
          </div>

          <div class="chart-item mt-50">
            <div class="chart-item">
              <div class="chart-content">
                <canvas id="pieChart"></canvas>
                <div class="chart-text">
                  <h2><b>Promedios de resultados<br><br> </b></h2>
                  <p>Esta gráfica de pastel muestra la distribución promedio de las respuestas en las diferentes
                    categorías evaluadas en la encuesta, permitiendo identificar visualmente las áreas con mejor y peor
                    desempeño. <br><br>Este resultado es el promedio de todas las respuestas para una pregunta en especifico y su impacto en la experiencia de usuario.</p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <!-- SECCIÓN PARA TABLAS -->

        <div class="card">
          <h2 class="title">Datos Transformados</h2>
          <h3 class="subtitle">Escala -3 a 3</h3>
          <div class="table-responsive">
            <table class="table is-striped is-fullwidth is-hoverable">
              <thead>
                <tr>
                  <th>Participante</th>
                  <th v-for="i in 8" :key="i">Ítem {{ i }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(scores, index) in transformedScores" :key="index">
                  <td>Participante {{ index + 1 }}</td>
                  <td v-for="(score, i) in scores" :key="i">{{ score.toFixed(2) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h2 class="title">Evaluación de las Escalas y Cálculo de la Media</h2>
          <div class="evaluation-info">
            <p><strong>Evaluación positiva:</strong> Valor <strong>&ge; 0.8</strong> indica una percepción favorable.
            </p>
            <p><strong>Evaluación negativa:</strong> Valor <strong>&le; -0.8</strong> indica una percepción
              desfavorable.</p>
            <p><strong>Evaluación neutra:</strong> Valor entre <strong>-0.8 y 0.8</strong> indica una percepción
              balanceada.</p>
          </div>
        </div>

        <div class="card">
          <h2 class="title">Evaluación de las Escalas y Cálculo de la Media</h2>
          <div class="evaluation-info">
            <p><strong><b>Evaluación positiva:</b></strong> Valor <strong>&ge; 0.8</strong> indica una percepción
              favorable.</p>
            <p><strong><b>Evaluación negativa:</b></strong> Valor <strong>&le; -0.8</strong> indica una percepción
              desfavorable.</p>
            <p><strong><b>Evaluación neutra:</b></strong> Valor entre <strong>-0.8 y 0.8</strong> indica una percepción
              balanceada.</p>
          </div>
        </div>

        <div class="card">
          <h2 class="title">Estadísticas de Ítems</h2>
          <div class="table-responsive">
            <table class="table is-striped is-fullwidth is-hoverable">
              <thead>
                <tr>
                  <th>Ítem</th>
                  <th>Media</th>
                  <th>Varianza</th>
                  <th>Desviación Estándar</th>
                  <th>Número de respuestas</th>
                  <th>Negativo</th>
                  <th>Positivo</th>
                  <th>Escala</th>
                  <th>Evaluación</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="stat in itemStatistics" :key="stat.item">
                  <td>{{ stat.item }}</td>
                  <td>{{ stat.mean }}</td>
                  <td>{{ stat.variance }}</td>
                  <td>{{ stat.stdDev }}</td>
                  <td>{{ numDocuments }}</td>
                  <td>{{ stat.negative }}</td>
                  <td>{{ stat.positive }}</td>
                  <td>{{ stat.scale }}</td>
                  <td>{{ stat.evaluation }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h2 class="title">Interpretación de los Resultados</h2>
          <ul>
            <li v-for="(scale, index) in scaleMeans" :key="index">
              <strong>Participante {{ index + 1 }}:</strong>
              <ul>
                <li>Pragmatic Quality: {{ interpretScale(scale.PQ) }}</li>
                <li>Hedonic Quality: {{ interpretScale(scale.HQ) }}</li>
                <li>Overall: {{ interpretScale(scale.OV) }}</li>
              </ul>
            </li>
          </ul>
          <p><strong>Número de respuestas:</strong> {{ numDocuments }}</p>
        </div>

        <div class="card">
          <h2 class="title">Escalas de Evaluación</h2>
          <div class="table-responsive">
            <table class="table is-striped is-fullwidth is-hoverable">
              <thead>
                <tr>
                  <th>Participante</th>
                  <th>Pragmatic Quality (PQ)</th>
                  <th>Hedonic Quality (HQ)</th>
                  <th>Overall (OV)</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(means, index) in scaleMeans" :key="index">
                  <td>{{ index + 1 }}</td>
                  <td>{{ means.PQ.toFixed(2) }}</td>
                  <td>{{ means.HQ.toFixed(2) }}</td>
                  <td>{{ means.OV.toFixed(2) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>


      <div class="chart-item mt-50">
        <div class="chart-item">
          <div class="chart-content">
            <canvas id="comparisonBarChart"></canvas>
            <div class="chart-text">
              <h2><b>Explicación PQ, HQ y OV<br><br> </b></h2>
              <p>Esta gráfica de barras compara tres métricas clave: la Calidad Pragmática (PQ), 
          la Calidad Hedónica (HQ) y la Valoración General (OV). Las barras muestran los promedios 
          obtenidos en cada dimensión, lo que permite identificar en qué áreas se destaca la experiencia 
          del usuario y dónde podrían realizarse mejoras.</p>
            </div>
          </div>
        </div>
      </div>


    </div>

  
    </div>
  </div>
</template>

<script>
import { db } from '../Auth/ConfigFirebase.js';
import { collection, getDocs } from 'firebase/firestore';
import Chart from 'chart.js/auto';
import html2pdf from 'html2pdf.js';

export default {
  name: 'AppAnalisis',
  data() {
    return {
      itemStatistics: [],
      surveyResults: [],
      scaleMeans: [],
      media: 0,
      mediana: 0,
      moda: 0,
      desviacionEstandar: 0,
      rango: 0,
      interpretacion: '',
      transformedScores: [],
      categories: [
        'Obstructivo vs Impulsor de apoyo',
        'Complicado vs Fácil',
        'Ineficiente vs Eficiente',
        'Confuso vs Claro',
        'Aburrido vs Emocionante',
        'No interesante vs Interesante',
        'Convencional vs Original',
        'Convencional vs Novedoso'
      ],
      numDocuments: 0,
      recommendations: []
    };
  },
  computed: {
    averageRatings() {
      if (this.surveyResults.length === 0) return [];
      return this.surveyResults[0].map((_, index) => {
        const sum = this.surveyResults.reduce((acc, val) => acc + val[index], 0);
        return (sum / this.surveyResults.length).toFixed(2);
      });
    }
  },
  methods: {
    generatePDF() {
      const element = document.getElementById('pdf-content'); // Elemento que contiene el contenido a exportar
      const opt = {
        margin: 10, // Márgenes del PDF
        filename: 'analisis_encuestas.pdf', // Nombre del archivo
        image: { type: 'jpeg', quality: 0.98 }, // Calidad de las imágenes
        html2canvas: { scale: 2 }, // Escala para mejorar la calidad
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }, // Formato del PDF
      };

      // Genera el PDF
      html2pdf().from(element).set(opt).save();
    },
    generateRecommendations() {
      const recommendations = this.averageRatings.map((average, index) => {
        const category = this.categories[index];
        let recommendation = '';

        if (average < 2) {
          recommendation = `El promedio de ${category} es muy bajo (${average}). Se recomienda realizar mejoras significativas en esta área.`;
        } else if (average >= 2 && average < 4) {
          recommendation = `El promedio de ${category} es bajo (${average}). Se sugiere considerar mejoras para optimizar esta área.`;
        } else if (average >= 4 && average < 6) {
          recommendation = `El promedio de ${category} es moderado (${average}). Aunque no es crítico, hay espacio para mejorar.`;
        } else if (average >= 6) {
          recommendation = `El promedio de ${category} es alto (${average}). ¡Buen trabajo! Sigue manteniendo este nivel.`;
        }

        return {
          category,
          average,
          recommendation
        };
      });

      return recommendations;
    },
    async fetchSurveyData() {
      try {
        const querySnapshot = await getDocs(collection(db, "surveys"));
        this.surveyResults = querySnapshot.docs.map(doc => doc.data().ratings.map(Number));

        this.numDocuments = querySnapshot.size; // Ahora numDocuments está correctamente asignada

        this.calculateStatistics(); // Calcula estadísticas básicas
        this.transformScores(); // Transforma los valores a la escala -3 a +3
        this.calculateScaleMeans(); // Calcula PQ, HQ y OV
        this.calculateItemStatistics();
      } catch (error) {
        console.error("Error al obtener datos:", error);
      }
    },
    interpretScale(value) {
      if (value >= 0.8) {
        return "Evaluación positiva";
      } else if (value <= -0.8) {
        return "Evaluación negativa";
      } else {
        return "Evaluación neutra";
      }
    },

    transformScores() {
      if (this.surveyResults.length === 0) return;

      // Transformamos los puntajes de cada participante y redondeamos a enteros
      this.transformedScores = this.surveyResults.map(participantScores => {
        return participantScores.map(score => {
          return Math.round(((score - 4) / 4) * 3); // Transformación y redondeo
        });
      });
    },
    calculateScaleMeans() {
      if (this.transformedScores.length === 0) return;

      this.scaleMeans = this.transformedScores.map(participantScores => {
        const PQ = (participantScores[0] + participantScores[1] + participantScores[2] + participantScores[3]) / 4;
        const HQ = (participantScores[4] + participantScores[5] + participantScores[6] + participantScores[7]) / 4;
        const OV = (PQ + HQ) / 2;

        return { PQ, HQ, OV };
      });
    },

    calculateItemStatistics() {
      if (this.transformedScores.length === 0) return;

      const numItems = this.transformedScores[0].length;
      const numDocuments = this.numDocuments; // Usamos la variable almacenada en fetchSurveyData()

      this.itemStatistics = Array.from({ length: numItems }, (_, index) => {
        const itemResponses = this.transformedScores.map(scores => scores[index]);

        const mean = itemResponses.reduce((acc, val) => acc + val, 0) / numDocuments;
        const variance = itemResponses.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / numDocuments;
        const stdDev = Math.sqrt(variance);

        let scaleEvaluation = "Neutral";
        if (mean > 0.8) scaleEvaluation = "Positiva";
        else if (mean < -0.8) scaleEvaluation = "Negativa";

        const labels = [
          ["Obstructivo", "Impulsor de apoyo"],
          ["Complicado", "Fácil"],
          ["Ineficiente", "Eficiente"],
          ["Confuso", "Claro"],
          ["Aburrido", "Emocionante"],
          ["No interesante", "Interesante"],
          ["Convencional", "Original"],
          ["Convencional", "Novedoso"]
        ];

        return {
          item: index + 1,
          mean: mean.toFixed(2),
          variance: variance.toFixed(2),
          stdDev: stdDev.toFixed(2),
          responses: numDocuments, // Ahora reutiliza el número de documentos almacenado
          negative: labels[index][0],
          positive: labels[index][1],
          scale: index < 4 ? "Calidad Pragmática" : "Calidad Hedónica",
          evaluation: scaleEvaluation
        };
      });
    }
    ,

    getScaleLabels(index) {
      const labels = [
        { negative: "obstructive", positive: "supportive" },
        { negative: "complicated", positive: "easy" },
        { negative: "inefficient", positive: "efficient" },
        { negative: "confusing", positive: "clear" },
        { negative: "boring", positive: "exciting" },
        { negative: "not interesting", positive: "interesting" },
        { negative: "conventional", positive: "inventive" },
        { negative: "usual", positive: "leading edge" }
      ];
      return labels[index];
    },

    calculateStatistics() {
      const ratings = this.surveyResults.flat();
      this.media = this.calculateMean(ratings);
      this.mediana = this.calculateMedian(ratings);
      this.moda = this.calculateMode(ratings);
      this.desviacionEstandar = this.calculateStandardDeviation(ratings);
      this.rango = Math.max(...ratings) - Math.min(...ratings);
      this.interpretationAnalysis();
    },
    calculateMean(data) {
      return (data.reduce((acc, num) => acc + num, 0) / data.length).toFixed(2);
    },
    calculateMedian(data) {
      data.sort((a, b) => a - b);
      const mid = Math.floor(data.length / 2);
      return data.length % 2 !== 0 ? data[mid] : ((data[mid - 1] + data[mid]) / 2).toFixed(2);
    },
    calculateMode(data) {
      const frequency = {};
      data.forEach(num => frequency[num] = (frequency[num] || 0) + 1);
      const maxFrequency = Math.max(...Object.values(frequency));
      return Object.keys(frequency).filter(key => frequency[key] === maxFrequency).join(', ');
    },
    calculateStandardDeviation(data) {
      const mean = this.calculateMean(data);
      const squareDiffs = data.map(value => Math.pow(value - mean, 2));
      const avgSquareDiff = this.calculateMean(squareDiffs);
      return Math.sqrt(avgSquareDiff).toFixed(2);
    },
    interpretationAnalysis() {
      if (this.media > 4) {
        this.interpretacion = 'La experiencia de usuario es excelente';
      } else if (this.media >= 3) {
        this.interpretacion = 'La experiencia de usuario es buena, pero con áreas de mejora';
      } else {
        this.interpretacion = 'Se requieren mejoras significativas en la experiencia de usuario';
      }
    },
    renderCharts() {
      // Ya existente para gráficos de barras y pastel
      const labels = [
        'Obstructivo vs Impulsor de apoyo',
        'Complicado vs Fácil',
        'Ineficiente vs Eficiente',
        'Confuso vs Claro',
        'Aburrido vs Emocionante',
        'No interesante vs Interesante',
        'Convencional vs Original',
        'Convencional vs Novedoso'
      ];

      const categories = [
        { left: 'Obstructivo', right: 'Impulsor de apoyo' },
        { left: 'Complicado', right: 'Fácil' },
        { left: 'Ineficiente', right: 'Eficiente' },
        { left: 'Confuso', right: 'Claro' },
        { left: 'Aburrido', right: 'Emocionante' },
        { left: 'No interesante', right: 'Interesante' },
        { left: 'Convencional', right: 'Original' },
        { left: 'Convencional', right: 'Novedoso' }
      ];

      const data = this.averageRatings;

      const formattedData = data.map((value, index) => ({
        category: labels[index],
        score: value,
        interpretation: value < 4 ? categories[index].left : categories[index].right
      }));

      // Gráfico de Barras (existente)
      new Chart(document.getElementById('barChart').getContext('2d'), {
        type: 'bar',
        data: {
          labels: formattedData.map(item => item.category),
          datasets: [{
            label: 'Promedio en Escala (1-8)',
            data: formattedData.map(item => item.score),
            backgroundColor: formattedData.map(item =>
              item.score >= 4 ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)'
            ),
            borderColor: formattedData.map(item =>
              item.score >= 4 ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)'
            ),
            borderWidth: 1
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          scales: {
            x: {
              min: 1,
              max: 8,
              ticks: {
                stepSize: 1,
                color: '#000000'
              },
              title: {
                display: true,
                text: 'Puntaje en Escala (1 = Extremo Izquierdo, 8 = Extremo Derecho)',
                color: '#000000'
              }
            },
            y: {
              ticks: {
                color: '#000000'
              },
              title: {
                display: true,
                text: 'Categorías',
                color: '#000000'
              }
            }
          },
          plugins: {
            legend: {
              labels: {
                color: '#000000'
              }
            },
            tooltip: {
              callbacks: {
                label: function (tooltipItem) {
                  const index = tooltipItem.dataIndex;
                  const interpretation = formattedData[index].interpretation;
                  return `Puntaje: ${tooltipItem.raw} (${interpretation})`;
                }
              }
            }
          }
        }
      });

      // Gráfico de Pastel (existente)
      new Chart(document.getElementById('pieChart').getContext('2d'), {
        type: 'pie',
        data: {
          labels: formattedData.map(item => item.category),
          datasets: [{
            data: formattedData.map(item => item.score),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF', '#FF6384'],
            borderWidth: 1
          }]
        },
        options: {
          plugins: {
            legend: {
              labels: {
                color: '#000000'
              }
            }
          }
        }
      });

      // Gráfico de Barras Comparando PQ, HQ y OV (nuevo)
      const scaleMeansData = this.scaleMeans;  // Datos de PQ, HQ y OV
      const comparisonLabels = ['Pragmatic Quality (PQ)', 'Hedonic Quality (HQ)', 'Overall (OV)'];
      const comparisonData = [
        scaleMeansData.reduce((sum, data) => sum + data.PQ, 0) / scaleMeansData.length,  // Media de PQ
        scaleMeansData.reduce((sum, data) => sum + data.HQ, 0) / scaleMeansData.length,  // Media de HQ
        scaleMeansData.reduce((sum, data) => sum + data.OV, 0) / scaleMeansData.length   // Media de OV
      ];

      new Chart(document.getElementById('comparisonBarChart').getContext('2d'), {
        type: 'bar',
        data: {
          labels: comparisonLabels,
          datasets: [{
            label: 'Promedio de PQ, HQ y OV',
            data: comparisonData,
            backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 159, 64, 0.6)', 'rgba(153, 102, 255, 0.6)'],
            borderColor: ['rgba(75, 192, 192, 1)', 'rgba(255, 159, 64, 1)', 'rgba(153, 102, 255, 1)'],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          scales: {
            x: {
              ticks: {
                color: '#000000'
              },
              title: {
                display: true,
                text: 'Escalas',
                color: '#000000'
              }
            },
            y: {
              ticks: {
                color: '#000000'
              },
              title: {
                display: true,
                text: 'Promedio',
                color: '#000000'
              }
            }
          },
          plugins: {
            legend: {
              labels: {
                color: '#000000'
              }
            },
            tooltip: {
              callbacks: {
                label: function (tooltipItem) {
                  return `Promedio: ${tooltipItem.raw.toFixed(2)}`;
                }
              }
            }
          }
        }
      });
    }



  },
  created() {
    this.fetchSurveyData();
  },
  watch: {
    surveyResults(newVal) {
      if (newVal.length > 0) {
        this.renderCharts();
        this.recommendations = this.generateRecommendations();
      }
    }
  }
};
</script>


<style scoped>
.login-background {
  background-image: url("@/assets/fondo1.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-direction: column;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(15px);
    z-index: 1;
  }

  >* {
    position: relative;
    z-index: 2;
  }
}

.charts-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.chart-item {
  display: flex;
  align-items: flex-start;
  /* Alinea los elementos al inicio */
  gap: 20px;
  /* Espacio entre la gráfica y las recomendaciones */
}

.chart-content {
  flex: 1;
  /* Ocupa el espacio disponible */
  display: flex;
  justify-content: center;
  /* Centra la gráfica */
}

canvas {
  max-width: 100%;
  /* Asegura que la gráfica no se desborde */
  height: auto;
}

#pieChart {
  width: 80px;
}

.chart-text {
  max-width: 300px;
  background: #ffffff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  margin-top: 20px;
}


.statistical-analysis {
  background: #ffffff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  margin-top: 20px;
}

.stats-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.stats-container p {
  white-space: nowrap;
}

.explanation-container {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.dashboard-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
}

.card {
  background: #ffffff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 15px;
}

.table-responsive {
  overflow-x: auto;
}

.evaluation-info p {
  font-size: 1rem;
  margin-bottom: 8px;
}

.recommendations {
  flex: 1;
  /* Ocupa el espacio disponible */
  margin-top: 0;
  /* Elimina el margen superior */
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.recommendations h3 {
  margin-bottom: 10px;
  font-size: 1.2em;
  color: #333;
}

.recommendations ul {
  list-style-type: none;
  padding: 0;
}

.recommendations li {
  margin-bottom: 10px;
  font-size: 1em;
  color: #555;
}

.download-button {
  background-color: #4CAF50; /* Color de fondo */
  color: white; /* Color del texto */
  padding: 10px 20px; /* Espaciado interno */
  border: none; /* Sin borde */
  border-radius: 5px; /* Bordes redondeados */
  cursor: pointer; /* Cursor tipo pointer */
  font-size: 16px; /* Tamaño de la fuente */
  margin-bottom: 20px; /* Margen inferior */
}

.download-button:hover {
  background-color: #45a049; /* Cambio de color al pasar el mouse */
}

</style>