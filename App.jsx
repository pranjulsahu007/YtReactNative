//rnfes
import { StyleSheet, Text, View , Image } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Text>Hello bhaiyon!!!</Text>


      <Image 
          source={{uri:"https://theeburgerdude.com/vegan-chocolate-chunk-cookies/"}}
          styles= {{width:200, height:300}}/>

    </View>
  )
}

export default App

const styles = StyleSheet.create({})