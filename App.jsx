//rnfes
import { StyleSheet, Text, View , Image, TouchableOpacity, Pressable } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Text>Hello bhaiyon!!!</Text>


      <Image 
          source={{uri:"https://theeburgerdude.com/vegan-chocolate-chunk-cookies/"}}
          styles= {{width:200, height:300}}/>

     <Pressable style={{padding:10 , backgroundColor:"yellow"}}>
      <Text> Press Me </Text>
     </Pressable>


    
    </View>
  )
}

export default App

const styles = StyleSheet.create({})