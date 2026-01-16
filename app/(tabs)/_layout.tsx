import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons';

const _layout = () => {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'coral' }} >
        <Tabs.Screen name='index' options={{title: 'Home',
        headerTitleAlign: "center",
        tabBarIcon: ({color, focused}) =>{ 
           return focused ? (
               <Ionicons name="home" size={24} color={color} />
            ) : (
                <Ionicons name="home-outline" size={24} color="black" />
            )
        }}}  />
        <Tabs.Screen name='login' options={{title: 'Login'}}  />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})