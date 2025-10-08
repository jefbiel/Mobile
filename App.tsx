import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar
} from 'react-native';


const App = () => {
  const [valor, setValor] = useState('0');
  const [operacao, setOperacao] = useState<string | null>(null);
  const [numeroAntigo, setNumeroAntigo] = useState<string | null>(null);
  const [expressao, setExpressao] = useState<string>('');


  const adicionarValor = (num: string) => {
    if (num === '.' && valor.includes('.')) {
      return;
    }
    if (valor === '0' && num !== '.') {
      setValor(num);
    } else {
      setValor(valor + num);
    }
    setExpressao(expressao + num);
  };


  const definirOperacao = (oper: string) => {
    if (numeroAntigo !== null) {
      calcular(oper);
    } else {
      setNumeroAntigo(valor);
    }
    setOperacao(oper);
    setValor('0');
    setExpressao(expressao + ' ' + oper + ' ');
  };


  const calcular = (proximaOperacao: string | null = null) => {
    const num1 = parseFloat(numeroAntigo ?? '0');
    const num2 = parseFloat(valor);


    if (isNaN(num1) || isNaN(num2)) {
      Alert.alert("Erro", "Entrada inválida.");
      return;
    }


    let resultado = 0;
    switch (operacao) {
      case '+': resultado = num1 + num2; break;
      case '-': resultado = num1 - num2; break;
      case 'X': resultado = num1 * num2; break;
      case '/':
        if (num2 === 0) {
          Alert.alert("Erro", "Divisão por zero não permitida.");
          limpar();
          return;
        }
        resultado = num1 / num2;
        break;
     
      default: return;
    }


    const resultadoString = resultado.toString();
    setValor(resultadoString);
    setExpressao(proximaOperacao ? resultadoString : expressao + ' = ' + resultadoString);
    setNumeroAntigo(proximaOperacao ? resultadoString : null);
    setOperacao(proximaOperacao);
  };


  const calcularPorcentagem = () => {
    const valorAtual = parseFloat(valor);
    if (isNaN(valorAtual)) {
      Alert.alert("Erro", "Entrada inválida.");
      return;
    }
    const resultado = (valorAtual / 100).toString();
    setValor(resultado);
    setExpressao(expressao + ' % = ' + resultado);
  };


  const limpar = () => {
    setValor('0');
    setNumeroAntigo(null);
    setOperacao(null);
    setExpressao('');
  };
 
  const inverterSinal = () => {
    if (valor !== '0') {
      const novoValor = (parseFloat(valor) * -1).toString();
      setValor(novoValor);
      setExpressao(novoValor);
    }
  };


  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={styles.safeArea.backgroundColor} />
      <View style={styles.container}>
        <View style={styles.visorContainer}>
          <Text style={styles.expressao}>{expressao || ' '}</Text>
          <Text style={styles.resultado}>{valor}</Text>
        </View>
        <View style={styles.botoesContainer}>
          <View style={styles.row}>
            <TouchableOpacity style={styles.botaoFuncao} onPress={limpar}>
              <Text style={styles.textoBotaoFuncao}>AC</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoFuncao} onPress={inverterSinal}>
              <Text style={styles.textoBotaoFuncao}>+/-</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoFuncao} onPress={calcularPorcentagem}>
              <Text style={styles.textoBotaoFuncao}>%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoOperador} onPress={() => definirOperacao('/')}>
              <Text style={styles.textoBotao}>÷</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('7')}>
              <Text style={styles.textoBotao}>7</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('8')}>
              <Text style={styles.textoBotao}>8</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('9')}>
              <Text style={styles.textoBotao}>9</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoOperador} onPress={() => definirOperacao('X')}>
              <Text style={styles.textoBotao}>×</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('4')}>
              <Text style={styles.textoBotao}>4</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('5')}>
              <Text style={styles.textoBotao}>5</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('6')}>
              <Text style={styles.textoBotao}>6</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoOperador} onPress={() => definirOperacao('-')}>
              <Text style={styles.textoBotao}>−</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('1')}>
              <Text style={styles.textoBotao}>1</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('2')}>
              <Text style={styles.textoBotao}>2</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('3')}>
              <Text style={styles.textoBotao}>3</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoOperador} onPress={() => definirOperacao('+')}>
              <Text style={styles.textoBotao}>+</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={[styles.botao, styles.botaoFlex2]} onPress={() => adicionarValor('0')}>
              <Text style={styles.textoBotao}>0</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => adicionarValor('.')}>
              <Text style={styles.textoBotao}>.</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoOperador} onPress={() => calcular()}>
              <Text style={styles.textoBotao}>=</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1C1C1C',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  visorContainer: {
    marginBottom: 30,
    alignItems: 'flex-end',
  },
  resultado: {
    fontSize: 80,
    fontWeight: '300',
    color: '#FFFFFF',
  },
  expressao: {
    fontSize: 24,
    color: '#A5A5A5',
    minHeight: 30,
  },
  botoesContainer: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  botao: {
    flex: 1,
    height: 80,
    backgroundColor: '#333333',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  botaoOperador: {
    flex: 1,
    height: 80,
    backgroundColor: '#00e1ffb9',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    elevation: 3,
  },
  botaoFuncao: {
    flex: 1,
    height: 80,
    backgroundColor: '#A5A5A5',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    elevation: 3,
  },
  textoBotaoFuncao: {
    color: '#1C1C1C',
    fontSize: 28,
    fontWeight: 'bold',
  },
  botaoFlex2: {
    flex: 2,
  },
});


export default App;






