import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);
  const [registros, setRegistros] = useState([]);

  const incrementarContador = () => {
    const nuevoContador = contador + 1;
    const ahora = new Date();
    const horaFormateada = ahora.toLocaleTimeString();

    setContador(nuevoContador);

    const nuevoRegistro = {
      id: Date.now().toString(),
      numero: nuevoContador,
      hora: horaFormateada,
      tipo: 'incremento',
    };

    setRegistros([nuevoRegistro, ...registros]);
  };

  // Reto 1: Función para restar
  const decrementarContador = () => {
    const nuevoContador = contador - 1;
    const ahora = new Date();
    const horaFormateada = ahora.toLocaleTimeString();

    setContador(nuevoContador);

    const nuevoRegistro = {
      id: Date.now().toString(),
      numero: nuevoContador,
      hora: horaFormateada,
      tipo: 'decremento',
    };

    setRegistros([nuevoRegistro, ...registros]);
  };

  // Reto 1: Función para reiniciar
  const reiniciarContador = () => {
    const ahora = new Date();
    const horaFormateada = ahora.toLocaleTimeString();

    setContador(0);

    const nuevoRegistro = {
      id: Date.now().toString(),
      numero: 0,
      hora: horaFormateada,
      tipo: 'reinicio',
    };

    setRegistros([nuevoRegistro, ...registros]);
  };

  // Reto 2: Estilo dinámico basado en el valor del contador
  const obtenerEstiloContador = () => {
    if (contador > 10) {
      return estilos.counterBoxHigh;
    } else if (contador < 0) {
      return estilos.counterBoxLow;
    }
    return estilos.counterBox;
  };

  const obtenerColorFondo = () => {
    if (contador > 10) {
      return '#ffebee'; // Rojo claro
    } else if (contador < 0) {
      return '#e3f2fd'; // Azul claro
    }
    return '#ffffff';
  };

  return (
    <View style={estilos.body}>
      <View style={[estilos.container, { backgroundColor: obtenerColorFondo() }]}>
        {/* Título y descripción */}
        <Text style={estilos.h1}>Interactividad con el DOM</Text>
        <Text style={estilos.descripcion}>
          Haz clic en los botones para manipular el contador y registrar la hora exacta del evento en la tabla.
        </Text>

        {/* Contador dinámico - Reto 2: cambia de color */}
        <Text style={obtenerEstiloContador()}>{contador}</Text>

        {/* Botones de acción - Reto 1 */}
        <View style={estilos.buttonContainer}>
          <TouchableOpacity
            style={estilos.btnClick}
            onPress={incrementarContador}
          >
            <Text style={estilos.btnText}>+ Like</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={estilos.btnDecrement}
            onPress={decrementarContador}
          >
            <Text style={estilos.btnText}>- Restar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={estilos.btnReset}
            onPress={reiniciarContador}
          >
            <Text style={estilos.btnText}>↺ Reiniciar</Text>
          </TouchableOpacity>
        </View>

        {/* Tabla de registros */}
        <View style={estilos.tableContainer}>
          {/* Cabecera de la tabla */}
          <View style={estilos.tableHeader}>
            <Text style={[estilos.th, estilos.cellNumero]}>Nº</Text>
            <Text style={[estilos.th, estilos.cellTipo]}>Tipo</Text>
            <Text style={[estilos.th, estilos.cellHora]}>Hora</Text>
          </View>

          {/* Cuerpo de la tabla con scroll */}
          <ScrollView style={estilos.tableBody}>
            {registros.map((item, index) => (
              <View
                key={item.id}
                style={[estilos.tr, index % 2 === 0 ? estilos.trEven : null]}
              >
                <Text style={[estilos.td, estilos.cellNumero]}>
                  {item.numero}
                </Text>
                <Text style={[estilos.td, estilos.cellTipo, 
                  item.tipo === 'incremento' ? estilos.textoIncremento : 
                  item.tipo === 'decremento' ? estilos.textoDecremento : 
                  estilos.textoReinicio
                ]}>
                  {item.tipo}
                </Text>
                <Text style={[estilos.td, estilos.cellHora]}>{item.hora}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: '#f4f7f6',
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  h1: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  descripcion: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  counterBox: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#2196F3',
  },
  // Reto 2: Estilos dinámicos
  counterBoxHigh: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#d32f2f', // Rojo cuando > 10
  },
  counterBoxLow: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#1976d2', // Azul cuando < 0
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  btnClick: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  btnDecrement: {
    backgroundColor: '#FF9800',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  btnReset: {
    backgroundColor: '#9E9E9E',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  btnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tableContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  th: {
    color: '#7f8c8d',
    fontWeight: '600',
    fontSize: 14,
    padding: 10,
    textAlign: 'center',
  },
  td: {
    color: '#333',
    fontSize: 14,
    padding: 10,
    textAlign: 'center',
  },
  cellNumero: {
    flex: 1,
  },
  cellTipo: {
    flex: 1.2,
  },
  cellHora: {
    flex: 1.5,
  },
  tableBody: {
    maxHeight: 170,
  },
  tr: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  trEven: {
    backgroundColor: '#fafafa',
  },
  // Reto 2: Colores para tipos de acción
  textoIncremento: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  textoDecremento: {
    color: '#FF9800',
    fontWeight: 'bold',
  },
  textoReinicio: {
    color: '#9E9E9E',
    fontWeight: 'bold',
  },
});