import { StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
    label: string;
    value: string;
    onTextChange: (t: string) => void;
    secureTextEntry?: boolean;
    placeholder?: string;
    error?: string
}

export default function Input({
    label,
    value,
    onTextChange,
    secureTextEntry,
    placeholder,
    error
}: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput 
                style={[
                    styles.input,
                    error ? styles.inputError : undefined
                ]}
                value={value}
                placeholder={placeholder}
                placeholderTextColor='#888'
                secureTextEntry={secureTextEntry}
                onChangeText={onTextChange}
                color="#000"
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20
    },
    label: {
        fontSize: 16,
        marginBottom: 6
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 8,
        fontSize: 16
    },
    inputError: {
        borderColor: 'red',
    },
    error: {
        color: 'red',
        marginTop: 4
    }
})