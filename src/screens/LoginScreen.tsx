import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import Input from "../components/Input";
import Button from "../components/Button";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Login">

export default function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [errors, setErrors] = useState<{email?: string, password?: string}>({})

    const [loading, setLoading] = useState(false)

    function isValid() {
        const newErrors: typeof errors = {}

        if (!email) {
            newErrors.email = "Email is required"
        } else if (!email.includes("@")) {
            newErrors.email = "Enter a valid email"
        }

        if (!password) {
            newErrors.password = "Password is required"
        } else if (password.length < 6) {
            newErrors.password = "Password must be greater than 6 characters"
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    function onLogin() {
        if (!isValid()) {
            return
        }

        setLoading(true)

        setTimeout(() => {
            setLoading(false)
            Alert.alert(
                "Success",
                "Logged in successfully",
                [
                    {
                        text: "OK",
                        onPress: () => navigation.navigate("Home", { email }),
                    }
                ]
            )
        }, 1200)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Login to continue</Text>

            <Input
                label="Email"
                value={email}
                onTextChange={setEmail}
                error={errors.email}
                placeholder="example@gmail.com"
            />

            <Input
                label="Password"
                value={password}
                onTextChange={setPassword}
                error={errors.password}
                secureTextEntry
                placeholder="*******"
            />

            <Button title="Login" onPress={onLogin} loading={loading}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center'
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 6
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 30,
        color: '#666'
    }
})