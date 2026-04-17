import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
 const theme = useColorScheme()
 //console.log(theme,"theme")
 const isDarkMode = theme ==='dark';
 
 const backgroundColor= isDarkMode ? "black":"white";
 const textColor= isDarkMode ? "white":"black";

  return (
    <View style={[styles.container,{backgroundColor:backgroundColor}]}>
      <Text styles={[styles.text, {color: textColor}]}>App</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
 container:{
  flex:1,
  justifyContent:"center",
  alignItems:"center",
  
 }
 text:{
  color:"white",
  fontSize:20,
  fontWeight:"bold",
 }

})