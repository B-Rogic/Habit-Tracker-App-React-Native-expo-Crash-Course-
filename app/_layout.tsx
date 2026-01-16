import { AuthProvider } from "@/lib/auth-context";
import { Stack, useRootNavigationState, useRouter } from "expo-router";
import { useEffect } from "react";

const RouteGuard = ({children}: { children: React.ReactNode }) => {
  const auth = false;
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();

  useEffect(() => {
    if(rootNavigationState?.key && !auth) {
      router.replace("/auth");
    }
  }, [auth, rootNavigationState?.key])

  return <>{children}</>
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RouteGuard>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false
            }}
          />
        </Stack>
      </RouteGuard>
    </AuthProvider>
  ) 
}
