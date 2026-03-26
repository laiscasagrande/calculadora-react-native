import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card } from 'react-native-paper';

export default function Calculadora() {
    const [valorAtual, setValorAtual] = useState(0);
    const [operacao, setOperacao] = useState(null);
    const [resultado, setResultado] = useState(0)

    function numero(num) {
        setValorAtual(num)
    }

    function operacaoSinal(sinalOperacao) {
        resultadoFinal()
        setOperacao(sinalOperacao)
    }

    function resultadoFinal() {

        let resultadoFinal = resultado;

        switch (operacao) {
            case '+':
                resultadoFinal += valorAtual
                break;
            case '*':
                resultadoFinal *= valorAtual
                break;
            case '/':
                resultadoFinal /= valorAtual
                break;
            case '-':
                resultadoFinal -= valorAtual
                break;
            default:
                resultadoFinal = valorAtual
        }

        setResultado(resultadoFinal)
        setValorAtual(0)
    }

    function limpar() {
        setResultado(0)
        setValorAtual(0)
        setOperacao(null)
    }

    return (
        <Card style={styles.card}>
            <Card.Content style={styles.cardContent}>
                <Card style={styles.resultado}>
                    <Card.Content>
                        <Text variant="titleLarge" style={{ fontSize: 30 }}>{valorAtual !== 0 ? valorAtual : resultado}</Text>
                    </Card.Content>
                </Card>
                <View style={styles.viewContent}>
                    <Button mode="contained" onPress={() => limpar()} style={styles.buttonNumero} labelStyle={{ fontSize: 11 }}>
                        AC
                    </Button>
                    <Button mode="contained" onPress={() => operacaoSinal('/')} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        ÷
                    </Button>
                </View>
                <View style={styles.viewContent}>
                    <Button mode="contained" onPress={() => numero(7)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        7
                    </Button>
                    <Button mode="contained" onPress={() => numero(8)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        8
                    </Button>
                    <Button mode="contained" onPress={() => numero(9)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        9
                    </Button>
                    <Button mode="contained" onPress={() => operacaoSinal('*')} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        x
                    </Button>
                </View>
                <View style={styles.viewContent}>
                    <Button mode="contained" onPress={() => numero(4)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        4
                    </Button>
                    <Button mode="contained" onPress={() => numero(5)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        5
                    </Button>
                    <Button mode="contained" onPress={() => numero(6)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        6
                    </Button>
                    <Button mode="contained" onPress={() => operacaoSinal('-')} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        -
                    </Button>
                </View>
                <View style={styles.viewContent}>
                    <Button mode="contained" onPress={() => numero(1)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        1
                    </Button>
                    <Button mode="contained" onPress={() => numero(2)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        2
                    </Button>
                    <Button mode="contained" onPress={() => numero(3)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        3
                    </Button>
                    <Button mode="contained" onPress={() => operacaoSinal('+')} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        +
                    </Button>
                </View>
                <View style={styles.viewContent}>
                    <Button mode="contained" onPress={() => numero(0)} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        0
                    </Button>
                    <Button mode="contained" onPress={() => resultadoFinal()} style={styles.buttonNumero} labelStyle={{ fontSize: 25 }}>
                        =
                    </Button>
                </View>
            </Card.Content>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '100%',
        height: '70%',
    },

    viewContent: {
        flexDirection: 'row',
        justifyContent: 'center'
    },

    buttonNumero: {
        margin: 5,
        aspectRatio: 1,
        borderRadius: 100,
        justifyContent: 'center'
    },

    cardContent: {
        flexDirection: 'column',
        gap: 20
    },

    resultado: {
        height: 75,
        justifyContent: 'center',
        alignItems: "flex-end",
    }
});
