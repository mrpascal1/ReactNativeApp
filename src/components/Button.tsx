import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
    title: string;
    onPress: () => void;
    loading?: boolean;
}

export default function Button({
    title,
    onPress,
    loading
}: Props) {
    return (
        <TouchableOpacity
            style={styles.btn}
            onPress={onPress}
            disabled={loading}
        >
            {loading 
                ? <ActivityIndicator />
                : <Text style={styles.text}>{title}</Text>

            }
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: '#007bff',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center'
    },
    text: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600'
    }
})