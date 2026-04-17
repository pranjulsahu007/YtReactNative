//rnfes
import { StyleSheet, Text, View , Image, TouchableOpacity, Pressable } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {

 



  return (

    <SafeAreaView style={{width:"100%", height:"100% ", backgroundColor:"red"}}>
      <Text style={{color:"white",fontSize:"20",fontWeight:"bold"}}>Hello bhaiyon!!!</Text>


      <Image 
          source={{uri:"https://theeburgerdude.com/vegan-chocolate-chunk-cookies/"}}
          styles= {{width:200, height:300}}/>

     <Pressable style={{padding:10 , backgroundColor:"yellow"}}>
      <Text> Press Me </Text>
     </Pressable>


    
    </SafeAreaView>
  )
}

//background-color (kebab case)
//backgroundColor //camel case

export default App

const styles = StyleSheet.create({})