import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View style={styles.container}>
      <view style={styles.box1}></view>
      <view style={styles.box2}></view>
      <view style={styles.box3}></view>
      <Text>App</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"black"

  },
//understanding flex
  box1:{
    flex:1,
    backgroundColor:"red",
    flexDirection:"row",
  },
  box2:{
     flex:2,
    backgroundColor:"yellow",
  },
  box3:{
    flex:3,
    backgroundColor:"green",
  },


})