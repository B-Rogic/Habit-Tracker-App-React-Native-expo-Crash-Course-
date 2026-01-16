import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import {Button, Text, TextInput, useTheme} from 'react-native-paper'


export default function AuthScreen() {
    const [isSignup, setIsSignup] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string | null>("");

    const router = useRouter()

    const {signIn, signUp} = useAuth()


    const handleSwitchMode = () => {
        setIsSignup(prev => !prev)
    }

    const theme = useTheme()

    const handleAuth = async () => {
        if(!email || !password) {
            setError("Please fill in all fields.");
            return;
        }

        if(password.length < 6) {
            setError("Passwords must be at least 6 characters long.");
            return;
        }

        setError(null);

        if(isSignup) {
            const error = await signUp(email, password);
            if(error) {
                setError(error)
                return
            }
            router.replace('/')
        } else{
            await signIn(email, password)
        }
    }

    return <KeyboardAvoidingView behavior={Platform.OS === "ios" ? 'padding' : 'height'} style={styles.container}>
        <View style={styles.content}>
            <Text variant="headlineMedium" style={styles.title}>{isSignup ? "Create Account" : "Welcome Back"}</Text>
            <TextInput
                onChangeText={setEmail}
                style={styles.input}
                label="Email"
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="example@gmail.com"
                mode="outlined"
            />
            <TextInput
                onChangeText={setPassword}
                style={styles.input}
                label="Password"
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="@Blessedrogic"
                mode="outlined"
            />

            {error && <Text style={{color: theme.colors.error}}>{error}</Text>}

            <Button onPress={handleAuth} style={styles.button} mode="contained">{isSignup ? "Sign Up" : "Sign In"}</Button>
            <Button mode="text" onPress={handleSwitchMode}>{isSignup ? "Already have an account? Sign In" : "Don't have an account"}</Button>
        </View>
    </KeyboardAvoidingView>
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        backgroundColor: "#f5f5f5",
    }, 
    content: {
        flex: 1, 
        padding: 16, 
        justifyContent: "center"
    }, 
    title: {
        textAlign: "center", 
        marginBottom: 24,
    }, 
    input: {
        marginBottom: 16,
    }, 
    button: {
        marginTop: 8,
    }
})