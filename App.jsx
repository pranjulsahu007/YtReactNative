//rnfes
import { StyleSheet, Text, View , Image, TouchableOpacity } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Text>Hello bhaiyon!!!</Text>


      <Image 
          source={{uri:"https://theeburgerdude.com/vegan-chocolate-chunk-cookies/"}}
          styles= {{width:200, height:300}}/>

    <Button title='Press me'> </Button>//not preferred


    <TouchableOpacity style={padding:10, backgroundColor:"green"} OnPress={()=>Alert.alert("pressed")}>

       <Text>BUTTON</Text>
    </TouchableOpacity>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})