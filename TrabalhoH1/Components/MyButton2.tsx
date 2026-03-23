import { Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
    title: string;
    onPress: () => void;
}

export default function MyButton2({ title, onPress }: Props) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.button}>
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 40,
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        width: '100%',
        margin: 10,
        backgroundColor: 'blue',
    },
    text: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        textAlign: 'center',
    }
});